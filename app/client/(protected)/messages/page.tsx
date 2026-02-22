import { auth } from '@/lib/auth/auth';
import { redirect } from 'next/navigation';
import MessagesClient from '@/components/client/MessagesClient';
import { FiMessageSquare } from 'react-icons/fi';

export default async function ClientMessagesPage() {
  const session = await auth();

  if (!session?.user || session.user.role !== 'CLIENT') {
    redirect('/client/login');
  }

  return (
    <div>
      <div className="flex items-start gap-4 mb-6">
        <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-accent-muted flex items-center justify-center">
          <FiMessageSquare className="w-6 h-6 text-accent" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-text-primary tracking-tight">Messages</h1>
          <p className="text-sm text-text-muted mt-0.5">
            Communicate with your project manager
          </p>
        </div>
      </div>

      <MessagesClient userId={session.user.id} userRole={session.user.role} />
    </div>
  );
}
