'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { FiCalendar, FiUser, FiCheckCircle, FiClock, FiAlertCircle, FiDollarSign, FiMessageSquare, FiUploadCloud, FiFileText, FiTrash2, FiRefreshCw, FiDownload, FiFile } from 'react-icons/fi';
import StatusBadge from '@/components/ui/StatusBadge';
import ProgressBar from '@/components/ui/ProgressBar';
import FileList from '@/components/ui/FileList';
import ChangeRequestForm from '@/components/client/ChangeRequestForm';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';

interface Milestone {
  id: string;
  title: string;
  description: string;
  status: string;
  expectedDate?: string;
}

interface Payment {
  id: string;
  description: string;
  amount: number;
  currency: string;
  dueDate: string;
  status: string;
}

interface ChangeRequest {
  id: string;
  title: string;
  message: string;
  status: string;
  adminResponse?: string;
  createdAt: string;
}

interface FileItem {
  id: string;
  fileName: string;
  fileSize: number;
  fileType: string;
  category: string;
  createdAt: string;
  uploadedBy?: { id?: string; name: string };
}

interface Project {
  name: string;
  description: string;
  scope: string;
  status: string;
  progress: number;
  manager: { name: string };
  milestones: Milestone[];
  payments: Payment[];
  changeRequests: ChangeRequest[];
  files: FileItem[];
  startDate?: string;
  expectedEndDate?: string;
}

interface ProjectDetailClientProps {
  projectId: string;
}

function isPdfFile(file: FileItem): boolean {
  const ext = file.fileName.toLowerCase().split('.').pop();
  return file.fileType === 'application/pdf' || ext === 'pdf';
}

export default function ProjectDetailClient({ projectId }: ProjectDetailClientProps) {
  const router = useRouter();
  const { success: toastSuccess, error: toastError } = useToast();
  const [project, setProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [isStartingChat, setIsStartingChat] = useState(false);
  const [isUploadingRequirements, setIsUploadingRequirements] = useState(false);
  const [uploadRequirementsError, setUploadRequirementsError] = useState('');
  const [deletingFileId, setDeletingFileId] = useState<string | null>(null);
  const [replacingFileId, setReplacingFileId] = useState<string | null>(null);
  const requirementsInputRef = useRef<HTMLInputElement>(null);
  const replaceInputRef = useRef<HTMLInputElement>(null);

  const fetchProject = async () => {
    try {
      const response = await fetch(`/api/projects/${projectId}`);
      const data = await response.json();

      if (response.ok) {
        setProject(data.project);
      } else {
        setError(data.error || 'Failed to load project');
      }
    } catch {
      setError('An error occurred while loading the project');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProject();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId]);

  const handleDownloadFile = async (fileId: string) => {
    try {
      const response = await fetch(`/api/projects/${projectId}/files/${fileId}/download`);
      const data = await response.json();

      if (response.ok) {
        window.open(data.url, '_blank');
      } else {
        toastError('Failed to download file');
      }
    } catch {
      toastError('An error occurred while downloading the file');
    }
  };

  const handleMessageManager = async () => {
    setIsStartingChat(true);
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectId }),
      });
      if (res.ok) {
        router.push('/client/messages');
      } else {
        toastError('Failed to start conversation');
      }
    } catch {
      toastError('An error occurred');
    } finally {
      setIsStartingChat(false);
    }
  };

  const requirementPdfs = project ? project.files.filter(isPdfFile) : [];

  const handleRequirementsFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !project) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setUploadRequirementsError('Please select a PDF file.');
      e.target.value = '';
      return;
    }
    setUploadRequirementsError('');
    setIsUploadingRequirements(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch(`/api/projects/${projectId}/requirements`, {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (res.ok) {
        toastSuccess('Project requirements uploaded successfully.');
        fetchProject();
      } else {
        setUploadRequirementsError(data.error || 'Upload failed.');
      }
    } catch {
      setUploadRequirementsError('An error occurred while uploading.');
    } finally {
      setIsUploadingRequirements(false);
      e.target.value = '';
    }
  };

  const handleDeleteRequirement = async (fileId: string) => {
    if (!confirm('Are you sure you want to delete this requirements document?')) return;
    setDeletingFileId(fileId);
    try {
      const res = await fetch(
        `/api/projects/${projectId}/requirements?fileId=${fileId}`,
        { method: 'DELETE' }
      );
      if (res.ok) {
        toastSuccess('File deleted successfully.');
        fetchProject();
      } else {
        const data = await res.json();
        toastError(data.error || 'Failed to delete file.');
      }
    } catch {
      toastError('An error occurred while deleting.');
    } finally {
      setDeletingFileId(null);
    }
  };

  const handleReplaceRequirement = (fileId: string) => {
    setReplacingFileId(fileId);
    replaceInputRef.current?.click();
  };

  const handleReplaceFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !replacingFileId) {
      setReplacingFileId(null);
      return;
    }
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      toastError('Please select a PDF file.');
      setReplacingFileId(null);
      e.target.value = '';
      return;
    }
    try {
      const formData = new FormData();
      formData.append('fileId', replacingFileId);
      formData.append('file', file);
      const res = await fetch(`/api/projects/${projectId}/requirements`, {
        method: 'PUT',
        body: formData,
      });
      if (res.ok) {
        toastSuccess('File replaced successfully.');
        fetchProject();
      } else {
        const data = await res.json();
        toastError(data.error || 'Failed to replace file.');
      }
    } catch {
      toastError('An error occurred while replacing the file.');
    } finally {
      setReplacingFileId(null);
      e.target.value = '';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4" />
          <p className="text-text-muted">Loading project...</p>
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="text-center py-12">
        <FiAlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-text-primary mb-2">Error</h3>
        <p className="text-sm text-text-muted mb-4">{error || 'Project not found'}</p>
        <Button onClick={() => router.push('/client/dashboard')}>
          Back to Dashboard
        </Button>
      </div>
    );
  }

  const completedMilestones = project.milestones.filter((m) => m.status === 'COMPLETED').length;
  const totalPayments = project.payments.reduce((sum, p) => sum + p.amount, 0);
  const paidPayments = project.payments
    .filter((p) => p.status === 'PAID')
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card padding="none" className="overflow-hidden">
        <div className="h-1.5 bg-accent rounded-t-xl" />
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1 min-w-0">
              <h1 className="text-xl sm:text-2xl font-bold text-text-primary tracking-tight mb-1.5">
                {project.name}
              </h1>
              <p className="text-sm text-text-muted leading-relaxed">{project.description}</p>
            </div>
            <div className="ml-4 flex-shrink-0">
              <StatusBadge status={project.status} type="project" />
            </div>
          </div>

          <div className="mb-5">
            <Button
              variant="outline"
              size="sm"
              onClick={handleMessageManager}
              isLoading={isStartingChat}
              leftIcon={<FiMessageSquare className="w-4 h-4" />}
            >
              Message Manager
            </Button>
          </div>

          <div className="mb-5">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-semibold text-text-muted">Overall progress</span>
              <span className="text-xs font-bold text-accent">{project.progress}%</span>
            </div>
            <ProgressBar progress={project.progress} showLabel={false} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-border-default">
            <div className="flex items-center gap-2 text-sm">
              <div className="p-1.5 rounded-lg bg-blue-100 dark:bg-blue-500/15">
                <FiUser className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <span className="text-xs text-text-muted block">Manager</span>
                <span className="text-sm font-medium text-text-primary">{project.manager.name}</span>
              </div>
            </div>
            {project.startDate && (
              <div className="flex items-center gap-2 text-sm">
                <div className="p-1.5 rounded-lg bg-green-100 dark:bg-green-500/15">
                  <FiCalendar className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <span className="text-xs text-text-muted block">Started</span>
                  <span className="text-sm font-medium text-text-primary">
                    {format(new Date(project.startDate), 'MMM d, yyyy')}
                  </span>
                </div>
              </div>
            )}
            {project.expectedEndDate && (
              <div className="flex items-center gap-2 text-sm">
                <div className="p-1.5 rounded-lg bg-orange-100 dark:bg-orange-500/15">
                  <FiClock className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <span className="text-xs text-text-muted block">Expected End</span>
                  <span className="text-sm font-medium text-text-primary">
                    {format(new Date(project.expectedEndDate), 'MMM d, yyyy')}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Project Scope */}
      <Card>
        <h2 className="text-lg font-semibold text-text-primary mb-3">Project Scope</h2>
        <p className="text-sm text-text-body whitespace-pre-wrap">{project.scope}</p>
      </Card>

      {/* Project requirements (PDF upload) */}
      <Card>
        <h2 className="text-lg font-semibold text-text-primary mb-2 flex items-center gap-2">
          <FiFileText className="w-5 h-5 text-accent" />
          Project requirements
        </h2>
        <p className="text-sm text-text-muted mb-4">
          Upload your project requirements document in PDF format. Your project manager will use this as reference.
        </p>
        <input
          ref={requirementsInputRef}
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleRequirementsFileChange}
          className="hidden"
          aria-label="Upload PDF"
        />
        <input
          ref={replaceInputRef}
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleReplaceFileChange}
          className="hidden"
          aria-label="Replace PDF"
        />
        <Button
          type="button"
          variant="outline"
          size="md"
          leftIcon={<FiUploadCloud className="w-5 h-5" />}
          isLoading={isUploadingRequirements}
          disabled={isUploadingRequirements}
          onClick={() => requirementsInputRef.current?.click()}
          className="mb-4"
        >
          {isUploadingRequirements ? 'Uploading...' : 'Upload PDF requirements'}
        </Button>
        {uploadRequirementsError && (
          <p className="text-sm text-red-600 dark:text-red-400 mb-4" role="alert">
            {uploadRequirementsError}
          </p>
        )}
        {requirementPdfs.length > 0 ? (
          <div>
            <p className="text-sm font-medium text-text-primary mb-2">Uploaded requirement documents</p>
            <div className="space-y-2">
              {requirementPdfs.map((file) => {
                const isDeleting = deletingFileId === file.id;
                const isReplacing = replacingFileId === file.id;
                return (
                  <div
                    key={file.id}
                    className={`flex items-center justify-between p-4 bg-bg-surface border border-border-default rounded-lg hover:border-border-strong transition-colors duration-200 ${
                      isDeleting ? 'opacity-50 pointer-events-none' : ''
                    }`}
                  >
                    <div className="flex items-center space-x-3 flex-1 min-w-0">
                      <FiFile className="w-5 h-5 text-red-500 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-text-primary truncate">
                          {file.fileName}
                        </p>
                        <div className="flex items-center space-x-2 text-xs text-text-muted mt-0.5">
                          <span>{formatFileSize(file.fileSize)}</span>
                          <span className="text-text-disabled">&bull;</span>
                          <span>{format(new Date(file.createdAt), 'MMM d, yyyy')}</span>
                          {file.uploadedBy && (
                            <>
                              <span className="text-text-disabled">&bull;</span>
                              <span>{file.uploadedBy.name}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1 ml-4">
                      <button
                        onClick={() => handleDownloadFile(file.id)}
                        className="p-2 text-text-muted hover:text-accent hover:bg-accent-muted rounded-md transition-colors duration-200"
                        title="Download"
                      >
                        <FiDownload className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleReplaceRequirement(file.id)}
                        disabled={isReplacing}
                        className="p-2 text-text-muted hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-500/10 rounded-md transition-colors duration-200 disabled:opacity-50"
                        title="Replace with a new PDF"
                      >
                        <FiRefreshCw className={`w-4 h-4 ${isReplacing ? 'animate-spin' : ''}`} />
                      </button>
                      <button
                        onClick={() => handleDeleteRequirement(file.id)}
                        disabled={isDeleting}
                        className="p-2 text-text-muted hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-md transition-colors duration-200 disabled:opacity-50"
                        title="Delete"
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <p className="text-sm text-text-muted py-4 border border-border-default border-dashed rounded-lg text-center bg-bg-subtle/50">
            No requirement documents uploaded yet. Upload a PDF above to get started.
          </p>
        )}
      </Card>

      {/* Milestones */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text-primary">Milestones</h2>
          <span className="text-sm text-text-muted">
            {completedMilestones} of {project.milestones.length} completed
          </span>
        </div>

        {project.milestones.length === 0 ? (
          <p className="text-sm text-text-muted text-center py-8">No milestones yet</p>
        ) : (
          <div className="space-y-3">
            {project.milestones.map((milestone) => (
              <div
                key={milestone.id}
                className="flex items-start space-x-3 p-4 border border-border-default rounded-lg"
              >
                <div className="flex-shrink-0 mt-0.5">
                  {milestone.status === 'COMPLETED' ? (
                    <FiCheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border-2 border-border-strong" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="text-sm font-medium text-text-primary">{milestone.title}</h3>
                    <StatusBadge status={milestone.status} type="milestone" />
                  </div>
                  <p className="text-sm text-text-muted mb-2">{milestone.description}</p>
                  {milestone.expectedDate && (
                    <p className="text-xs text-text-disabled">
                      Expected: {format(new Date(milestone.expectedDate), 'MMM d, yyyy')}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Files */}
      <Card>
        <h2 className="text-lg font-semibold text-text-primary mb-4">Project Files</h2>
        <FileList
          files={project.files}
          onDownload={handleDownloadFile}
          showDelete={false}
        />
      </Card>

      {/* Payments */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text-primary">Payments</h2>
          <div className="text-sm text-text-muted">
            <span className="font-medium text-text-primary">${paidPayments.toLocaleString()}</span>
            {' / '}
            <span>${totalPayments.toLocaleString()}</span>
          </div>
        </div>

        {project.payments.length === 0 ? (
          <p className="text-sm text-text-muted text-center py-8">No payment records yet</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border-default">
                  <th className="text-left py-3 px-4 font-medium text-text-muted">Description</th>
                  <th className="text-left py-3 px-4 font-medium text-text-muted">Amount</th>
                  <th className="text-left py-3 px-4 font-medium text-text-muted">Due Date</th>
                  <th className="text-left py-3 px-4 font-medium text-text-muted">Status</th>
                </tr>
              </thead>
              <tbody>
                {project.payments.map((payment) => (
                  <tr key={payment.id} className="border-b border-border-subtle">
                    <td className="py-3 px-4 text-text-primary">{payment.description}</td>
                    <td className="py-3 px-4 text-text-primary">
                      ${payment.amount.toLocaleString()} {payment.currency}
                    </td>
                    <td className="py-3 px-4 text-text-muted">
                      {format(new Date(payment.dueDate), 'MMM d, yyyy')}
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge status={payment.status} type="payment" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Change Requests */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChangeRequestForm projectId={projectId} onSuccess={fetchProject} />

        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Request History</h3>

          {project.changeRequests.length === 0 ? (
            <p className="text-sm text-text-muted text-center py-8">No change requests yet</p>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {project.changeRequests.map((request) => (
                <div key={request.id} className="p-4 border border-border-default rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-sm font-medium text-text-primary">{request.title}</h4>
                    <StatusBadge status={request.status} type="changeRequest" />
                  </div>
                  <p className="text-sm text-text-muted mb-2">{request.message}</p>
                  {request.adminResponse && (
                    <div className="mt-3 pt-3 border-t border-border-subtle">
                      <p className="text-xs font-medium text-text-muted mb-1">Admin Response:</p>
                      <p className="text-sm text-text-body">{request.adminResponse}</p>
                    </div>
                  )}
                  <p className="text-xs text-text-disabled mt-2">
                    {format(new Date(request.createdAt), 'MMM d, yyyy h:mm a')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
