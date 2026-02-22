import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth/auth';
import { prisma } from '@/lib/db/client';
import { z } from 'zod';

const createMeetingRequestSchema = z.object({
  preferredDate: z.string().refine((val) => !isNaN(Date.parse(val)), 'Invalid date'),
  preferredTimeSlot: z.enum(['MORNING', 'AFTERNOON', 'EVENING']),
  topic: z.string().min(1, 'Topic is required').max(200),
  notes: z.string().max(1000).optional(),
});

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    if (session.user.role !== 'CLIENT') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const requests = await prisma.meetingRequest.findMany({
      where: { clientId: session.user.id },
      orderBy: { preferredDate: 'desc' },
    });
    return NextResponse.json(requests);
  } catch (error) {
    console.error('Meeting requests GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch meeting requests' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    if (session.user.role !== 'CLIENT') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const parsed = createMeetingRequestSchema.safeParse(body);
    if (!parsed.success) {
      const message = parsed.error.errors.map((e) => e.message).join('; ');
      return NextResponse.json({ error: message }, { status: 400 });
    }

    const { preferredDate, preferredTimeSlot, topic, notes } = parsed.data;
    const dateObj = new Date(preferredDate);
    const dateStr = dateObj.toISOString().slice(0, 10);
    const dayStart = new Date(dateStr + 'T00:00:00.000Z');
    const dayEnd = new Date(dayStart);
    dayEnd.setUTCDate(dayEnd.getUTCDate() + 1);

    const existing = await prisma.meetingRequest.findFirst({
      where: {
        preferredDate: { gte: dayStart, lt: dayEnd },
        preferredTimeSlot,
        status: { not: 'CANCELLED' },
      },
    });
    if (existing) {
      return NextResponse.json(
        { error: 'This time slot is no longer available. Please choose another date or slot.' },
        { status: 409 }
      );
    }

    const meetingRequest = await prisma.meetingRequest.create({
      data: {
        clientId: session.user.id,
        preferredDate: dateObj,
        preferredTimeSlot,
        topic,
        notes: notes || null,
      },
    });
    return NextResponse.json(meetingRequest, { status: 201 });
  } catch (error) {
    console.error('Meeting request POST error:', error);
    return NextResponse.json({ error: 'Failed to submit meeting request' }, { status: 500 });
  }
}
