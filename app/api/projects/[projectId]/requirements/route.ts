import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth/auth';
import { getProjectById } from '@/lib/db/queries/projects';
import { prisma } from '@/lib/db/client';
import { uploadFile, deleteFile, validateFileSize } from '@/lib/storage/blob';

const PDF_MIME = 'application/pdf';
const MAX_PDF_SIZE_MB = 20;

function isPdf(file: File): boolean {
  const ext = file.name.toLowerCase().split('.').pop();
  return file.type === PDF_MIME || ext === 'pdf';
}

async function requireClientProject(projectId: string) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }) };
  }
  if (session.user.role !== 'CLIENT') {
    return { error: NextResponse.json({ error: 'Forbidden' }, { status: 403 }) };
  }
  const project = await getProjectById(projectId, session.user.id, 'CLIENT');
  if (!project) {
    return { error: NextResponse.json({ error: 'Project not found or access denied' }, { status: 404 }) };
  }
  return { session, project };
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await params;
    const check = await requireClientProject(projectId);
    if ('error' in check && !('session' in check)) return check.error;
    const { session } = check as { session: NonNullable<Awaited<ReturnType<typeof auth>>> };

    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    if (!file) {
      return NextResponse.json({ error: 'No file provided. Please upload a PDF.' }, { status: 400 });
    }
    if (!isPdf(file)) {
      return NextResponse.json({ error: 'Only PDF files are allowed for project requirements.' }, { status: 400 });
    }
    if (!validateFileSize(file.size, MAX_PDF_SIZE_MB)) {
      return NextResponse.json({ error: `File size must be under ${MAX_PDF_SIZE_MB}MB.` }, { status: 400 });
    }

    const uploadResult = await uploadFile(file, `projects/${projectId}/requirements/${Date.now()}-${file.name}`);
    const projectFile = await prisma.projectFile.create({
      data: {
        projectId,
        fileName: file.name,
        fileUrl: uploadResult.url,
        fileSize: file.size,
        fileType: PDF_MIME,
        category: 'DOCUMENT',
        description: 'Project requirements (uploaded by client)',
        uploadedById: session.user.id,
      },
      include: { uploadedBy: { select: { id: true, name: true } } },
    });

    return NextResponse.json({ file: projectFile }, { status: 201 });
  } catch (error) {
    console.error('Requirements upload error:', error);
    return NextResponse.json({ error: 'Failed to upload file. Please try again.' }, { status: 500 });
  }
}

/**
 * DELETE: Client deletes one of their requirement PDFs.
 * Query param: ?fileId=...
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await params;
    const check = await requireClientProject(projectId);
    if ('error' in check && !('session' in check)) return check.error;
    const { session } = check as { session: NonNullable<Awaited<ReturnType<typeof auth>>> };

    const { searchParams } = new URL(request.url);
    const fileId = searchParams.get('fileId');
    if (!fileId) {
      return NextResponse.json({ error: 'fileId is required' }, { status: 400 });
    }

    const file = await prisma.projectFile.findUnique({ where: { id: fileId } });
    if (!file || file.projectId !== projectId) {
      return NextResponse.json({ error: 'File not found' }, { status: 404 });
    }
    if (file.uploadedById !== session.user.id) {
      return NextResponse.json({ error: 'You can only delete files you uploaded' }, { status: 403 });
    }

    await deleteFile(file.fileUrl);
    await prisma.projectFile.delete({ where: { id: fileId } });

    return NextResponse.json({ message: 'File deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error('Requirements delete error:', error);
    return NextResponse.json({ error: 'Failed to delete file' }, { status: 500 });
  }
}

/**
 * PUT: Client replaces an existing requirement PDF with a new one.
 * FormData: fileId (string) + file (PDF)
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await params;
    const check = await requireClientProject(projectId);
    if ('error' in check && !('session' in check)) return check.error;
    const { session } = check as { session: NonNullable<Awaited<ReturnType<typeof auth>>> };

    const formData = await request.formData();
    const fileId = formData.get('fileId') as string | null;
    const newFile = formData.get('file') as File | null;

    if (!fileId || !newFile) {
      return NextResponse.json({ error: 'fileId and a new PDF file are required' }, { status: 400 });
    }
    if (!isPdf(newFile)) {
      return NextResponse.json({ error: 'Only PDF files are allowed.' }, { status: 400 });
    }
    if (!validateFileSize(newFile.size, MAX_PDF_SIZE_MB)) {
      return NextResponse.json({ error: `File size must be under ${MAX_PDF_SIZE_MB}MB.` }, { status: 400 });
    }

    const existing = await prisma.projectFile.findUnique({ where: { id: fileId } });
    if (!existing || existing.projectId !== projectId) {
      return NextResponse.json({ error: 'File not found' }, { status: 404 });
    }
    if (existing.uploadedById !== session.user.id) {
      return NextResponse.json({ error: 'You can only replace files you uploaded' }, { status: 403 });
    }

    await deleteFile(existing.fileUrl);
    const uploadResult = await uploadFile(newFile, `projects/${projectId}/requirements/${Date.now()}-${newFile.name}`);

    const updated = await prisma.projectFile.update({
      where: { id: fileId },
      data: {
        fileName: newFile.name,
        fileUrl: uploadResult.url,
        fileSize: newFile.size,
        fileType: PDF_MIME,
      },
      include: { uploadedBy: { select: { id: true, name: true } } },
    });

    return NextResponse.json({ file: updated }, { status: 200 });
  } catch (error) {
    console.error('Requirements replace error:', error);
    return NextResponse.json({ error: 'Failed to replace file' }, { status: 500 });
  }
}
