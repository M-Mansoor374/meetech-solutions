'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { FiUser, FiMail, FiLock, FiShield, FiSettings } from 'react-icons/fi';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { useToast } from '@/components/ui/Toast';

export default function ClientProfilePage() {
  const { data: session } = useSession();
  const { success: toastSuccess, error: toastError } = useToast();
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState('');

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    setFormError('');

    if (newPassword !== confirmPassword) {
      setFormError('Passwords do not match');
      return;
    }

    if (newPassword.length < 8) {
      setFormError('Password must be at least 8 characters');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      const data = await response.json();

      if (response.ok) {
        toastSuccess('Password changed successfully');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
        setTimeout(() => setIsChangingPassword(false), 500);
      } else {
        setFormError(data.error || 'Failed to change password');
      }
    } catch {
      toastError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!session?.user) {
    return null;
  }

  const initials = session.user.name
    ?.split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || '?';

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-accent-muted flex items-center justify-center">
          <FiSettings className="w-6 h-6 text-accent" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-text-primary tracking-tight">Profile Settings</h1>
          <p className="text-sm text-text-muted mt-0.5">Manage your account information and security</p>
        </div>
      </div>

      {/* User card */}
      <Card padding="none" className="overflow-hidden">
        <div className="relative bg-accent px-6 py-8 overflow-hidden">
          <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'radial-gradient(circle at 30% 40%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          <div className="relative flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-bg-surface flex items-center justify-center text-2xl font-bold text-accent shadow-lg ring-4 ring-white/20">
              {initials}
            </div>
            <div className="text-text-inverse">
              <h2 className="text-xl font-bold">{session.user.name}</h2>
              <p className="text-text-inverse/75 text-sm">{session.user.email}</p>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <InfoTile icon={FiUser} label="Full Name" value={session.user.name || 'N/A'} color="blue" />
            <InfoTile icon={FiMail} label="Email Address" value={session.user.email || 'N/A'} color="purple" />
            <InfoTile icon={FiShield} label="Account Type" value="Client" color="green" />
            <InfoTile icon={FiLock} label="Security" value="Protected" color="orange" />
          </div>
        </div>
      </Card>

      {/* Change Password */}
      <Card>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 dark:bg-orange-500/15 rounded-xl">
              <FiLock className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-text-primary">Change Password</h2>
              <p className="text-xs text-text-muted mt-0.5">Keep your account secure</p>
            </div>
          </div>
          {!isChangingPassword && (
            <Button variant="primary" size="sm" onClick={() => setIsChangingPassword(true)}>
              Change
            </Button>
          )}
        </div>

        {isChangingPassword ? (
          <form onSubmit={handleChangePassword} className="space-y-4">
            {formError && (
              <div className="p-3.5 rounded-xl border border-red-200 bg-red-50 dark:border-red-500/30 dark:bg-red-500/10">
                <p className="text-sm text-red-700 dark:text-red-300">{formError}</p>
              </div>
            )}
            <Input id="currentPassword" type="password" label="Current Password" isRequired value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} disabled={isLoading} placeholder="Enter current password" />
            <Input id="newPassword" type="password" label="New Password" isRequired value={newPassword} onChange={(e) => setNewPassword(e.target.value)} disabled={isLoading} placeholder="Enter new password" hint="Must be at least 8 characters" />
            <Input id="confirmPassword" type="password" label="Confirm New Password" isRequired value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} disabled={isLoading} placeholder="Confirm new password" />
            <div className="flex gap-3 pt-1">
              <Button type="submit" isLoading={isLoading} className="flex-1">
                {isLoading ? 'Updating...' : 'Update Password'}
              </Button>
              <Button type="button" variant="outline" onClick={() => { setIsChangingPassword(false); setCurrentPassword(''); setNewPassword(''); setConfirmPassword(''); setFormError(''); }} disabled={isLoading}>
                Cancel
              </Button>
            </div>
          </form>
        ) : (
          <div className="flex items-center gap-3 p-4 bg-accent-muted/60 border border-accent/15 rounded-xl">
            <FiShield className="w-5 h-5 text-accent flex-shrink-0" />
            <p className="text-sm text-text-body">
              Your password is encrypted and secure. Change it regularly to maintain account security.
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}

function InfoTile({ icon: Icon, label, value, color }: { icon: React.ElementType; label: string; value: string; color: 'blue' | 'purple' | 'green' | 'orange' }) {
  const styles = {
    blue: 'bg-blue-100 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400',
    purple: 'bg-purple-100 dark:bg-purple-500/15 text-purple-600 dark:text-purple-400',
    green: 'bg-green-100 dark:bg-green-500/15 text-green-600 dark:text-green-400',
    orange: 'bg-orange-100 dark:bg-orange-500/15 text-orange-600 dark:text-orange-400',
  };
  return (
    <div className="p-3.5 bg-bg-subtle rounded-xl border border-border-default">
      <div className="flex items-center gap-2.5 mb-1.5">
        <div className={`p-1.5 rounded-lg ${styles[color]}`}>
          <Icon className="w-4 h-4" />
        </div>
        <span className="text-xs font-medium text-text-muted">{label}</span>
      </div>
      <p className="text-sm font-semibold text-text-primary truncate">{value}</p>
    </div>
  );
}
