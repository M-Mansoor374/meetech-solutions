'use client';

import { signOut } from 'next-auth/react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { FiHome, FiUser, FiLogOut, FiMenu, FiX, FiMessageSquare, FiCalendar, FiChevronRight } from 'react-icons/fi';
import { useState, useCallback, useEffect } from 'react';
import { ThemeToggle } from '@/components/theme/ThemeToggle';

interface ClientLayoutProps {
  children: React.ReactNode;
  user: {
    name: string;
    email: string;
  };
}

const navigation = [
  { name: 'My Projects', href: '/client/dashboard', icon: FiHome },
  { name: 'Book Your Meeting', href: '/client/book-meeting', icon: FiCalendar },
  { name: 'Messages', href: '/client/messages', icon: FiMessageSquare },
  { name: 'Profile', href: '/client/profile', icon: FiUser },
] as const;

export default function ClientLayout({ children, user }: ClientLayoutProps) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const fetchUnread = async () => {
      try {
        const res = await fetch('/api/messages/unread-count');
        const data = await res.json();
        if (res.ok) setUnreadCount(data.count);
      } catch { /* ignore */ }
    };
    fetchUnread();
    const interval = setInterval(fetchUnread, 30000);
    return () => clearInterval(interval);
  }, []);

  const closeSidebar = useCallback(() => setIsSidebarOpen(false), []);

  useEffect(() => { closeSidebar(); }, [pathname, closeSidebar]);

  useEffect(() => {
    if (!isSidebarOpen) return;
    const handleEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') closeSidebar(); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isSidebarOpen, closeSidebar]);

  useEffect(() => {
    document.body.style.overflow = isSidebarOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isSidebarOpen]);

  const handleSignOut = async () => {
    if (isSigningOut) return;
    setIsSigningOut(true);
    try {
      await signOut({ redirect: false });
      window.location.href = '/client/login';
    } catch {
      setIsSigningOut(false);
    }
  };

  const initials = user.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-bg-page">
      {/* Backdrop */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      {/* ── Sidebar ── */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-[280px] bg-bg-surface border-r border-border-default transform transition-transform duration-300 ease-out lg:translate-x-0 ${
          isSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:shadow-none'
        }`}
      >
        <div className="flex flex-col h-full">

          {/* ── Logo ── */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-border-default">
            <Link
              href="/client/dashboard"
              className="flex items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
            >
              <Image
                src="/icon.png"
                alt="Meetech"
                width={64}
                height={64}
                className="h-11 w-auto transition-all duration-300 group-hover:scale-105 group-hover:drop-shadow-lg dark-logo"
                priority
              />
              <Image
                src="/iconlight.png"
                alt="Meetech"
                width={64}
                height={64}
                className="h-11 w-auto transition-all duration-300 group-hover:scale-105 group-hover:drop-shadow-lg light-logo"
                priority
              />
            </Link>
            <button
              onClick={closeSidebar}
              className="lg:hidden p-2 text-text-muted hover:text-text-primary rounded-xl hover:bg-bg-subtle transition-colors"
              aria-label="Close sidebar"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>

          {/* ── "CLIENT PORTAL" label ── */}
          <div className="px-6 pt-5 pb-2">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-text-muted">
              Client Portal
            </span>
          </div>

          {/* ── Navigation ── */}
          <nav className="flex-1 px-3 pb-4 space-y-0.5">
            {navigation.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`group flex items-center gap-3 px-4 py-3 rounded-xl text-[13px] font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-accent text-white shadow-lg shadow-accent/20'
                      : 'text-text-muted hover:text-text-primary hover:bg-bg-subtle'
                  }`}
                  onClick={closeSidebar}
                >
                  <Icon className={`w-[18px] h-[18px] flex-shrink-0 transition-colors ${
                    isActive ? 'text-white' : 'text-text-disabled group-hover:text-text-muted'
                  }`} />

                  <span className="flex-1">{item.name}</span>

                  {item.name === 'Messages' && unreadCount > 0 && (
                    <span className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-[10px] font-bold rounded-full ${
                      isActive ? 'bg-white/25 text-white' : 'bg-red-500 text-white'
                    }`}>
                      {unreadCount > 99 ? '99+' : unreadCount}
                    </span>
                  )}

                  {isActive && (
                    <FiChevronRight className="w-3.5 h-3.5 text-white/60" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* ── User + Footer ── */}
          <div className="border-t border-border-default">
            {/* User card */}
            <div className="px-4 py-4">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-bg-subtle border border-border-default">
                <div className="w-9 h-9 rounded-full bg-accent flex items-center justify-center text-white font-bold text-xs flex-shrink-0 shadow-sm">
                  {initials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-text-primary truncate leading-tight">{user.name}</p>
                  <p className="text-[11px] text-text-muted truncate">{user.email}</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="px-4 pb-4 space-y-2">
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-semibold text-text-muted tracking-wide uppercase">Theme</span>
                <ThemeToggle />
              </div>

              <button
                onClick={handleSignOut}
                disabled={isSigningOut}
                className="flex items-center gap-2.5 w-full px-4 py-2.5 rounded-xl text-[13px] font-semibold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors disabled:opacity-50"
              >
                <FiLogOut className="w-4 h-4" />
                {isSigningOut ? 'Signing out...' : 'Sign Out'}
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <div className="lg:pl-[280px]">
        {/* Mobile header */}
        <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between h-[60px] px-4 bg-bg-surface/95 backdrop-blur-xl border-b border-border-default shadow-sm">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2.5 text-text-muted hover:text-text-primary rounded-xl hover:bg-bg-subtle transition-colors"
            aria-label="Open sidebar"
          >
            <FiMenu className="w-5 h-5" />
          </button>
          <Link href="/client/dashboard" className="flex items-center">
            <Image src="/icon.png" alt="Meetech" width={64} height={64} className="h-8 w-auto dark-logo" priority />
            <Image src="/iconlight.png" alt="Meetech" width={64} height={64} className="h-8 w-auto light-logo" priority />
          </Link>
          <ThemeToggle />
        </header>

        {/* Page content */}
        <main className="p-5 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-6xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
