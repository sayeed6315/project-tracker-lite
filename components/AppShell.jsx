'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  LayoutDashboard,
  FolderKanban,
  Settings as SettingsIcon,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { announceAuthChange, useWorkspace } from '@/context/WorkspaceContext';
import ConfirmDialog from './ConfirmDialog';

export default function AppShell({ active, children }) {
  const { user, refreshWorkspace, loading } = useWorkspace();
  const name = user?.name || '';
  const photo = user?.photo || '';
  const email = user?.email || '';
  const [collapsed, setCollapsed] = useState(() =>
    typeof window !== 'undefined' ? Boolean(window.__projectTrackerLastSidebarCollapsed) : false,
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [logoutBusy, setLogoutBusy] = useState(false);

  useEffect(() => {
    if (!user?.id) return;
    window.__projectTrackerSidebarByUser ||= {};
    const saved = window.__projectTrackerSidebarByUser[user.id];
    const initial = saved === undefined ? Boolean(user?.preferences?.sidebarCollapsed) : saved;
    window.__projectTrackerSidebarByUser[user.id] = initial;
    window.__projectTrackerLastSidebarCollapsed = initial;
    setCollapsed(initial);
    document.documentElement.dataset.theme = user?.preferences?.theme || 'light';
  }, [user?.id, user?.preferences?.sidebarCollapsed, user?.preferences?.theme]);

  useEffect(() => {
    if (!loading && !user) {
      window.location.replace('/login');
      return;
    }
    if (!user) {
      return;
    }
    const onProfileUpdated = () => refreshWorkspace();
    window.addEventListener('profile-updated', onProfileUpdated);
    return () => window.removeEventListener('profile-updated', onProfileUpdated);
  }, [user, loading, refreshWorkspace]);

  function toggleSidebar() {
    const next = !collapsed;
    setCollapsed(next);
    window.__projectTrackerSidebarByUser ||= {};
    window.__projectTrackerSidebarByUser[user.id] = next;
    window.__projectTrackerLastSidebarCollapsed = next;
    fetch('/api/auth/me', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ preferences: { sidebarCollapsed: next } }),
    }).catch(() => {});
  }

  async function logout() {
    setLogoutBusy(true);
    try {
      const response = await fetch('/api/auth/logout', { method: 'POST' });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to log out.');
      announceAuthChange();
      window.location.href = '/login';
    } catch (error) {
      window.alert(error.message || 'Unable to log out. Please try again.');
      setLogoutBusy(false);
      setLogoutOpen(false);
    }
  }

  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  const navItems = [
    {
      href: '/dashboard',
      key: 'dashboard',
      label: 'Dashboard',
      Icon: LayoutDashboard,
    },
    {
      href: '/projects',
      key: 'projects',
      label: 'Projects',
      Icon: FolderKanban,
    },
    {
      href: '/settings',
      key: 'settings',
      label: 'Settings',
      Icon: SettingsIcon,
    },
  ];

  if (loading || !user)
    return (
      <main className="main-content">
        <div className="not-found">
          <p className="muted">Checking your session…</p>
        </div>
      </main>
    );

  return (
    <div
      className={`app-shell ${collapsed ? 'sidebar-collapsed' : ''} ${mobileMenuOpen ? 'mobile-menu-open' : ''}`}
    >
      <header className="mobile-topbar">
        <Link href="/dashboard" className="mobile-brand" aria-label="Project Tracker home">
          <span className="brand-mark">
            <CheckSquare size={19} />
          </span>
          <span>Project Tracker</span>
        </Link>
        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>
      {mobileMenuOpen && (
        <button
          type="button"
          className="mobile-nav-backdrop"
          aria-label="Close navigation"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      <aside className="sidebar">
        <div className="sidebar-top-row">
          <Link href="/dashboard" className="brand" aria-label="Project Tracker home">
            <span className="brand-mark">
              <CheckSquare size={20} />
            </span>
            <span>Project Tracker</span>
          </Link>
          <button
            className="sidebar-toggle"
            onClick={toggleSidebar}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>
        <p className="nav-caption">WORKSPACE</p>
        <nav className="side-nav" aria-label="Main navigation">
          {navItems.slice(0, 2).map(({ href, key, label, Icon }) => (
            <Link
              key={key}
              className={`nav-link ${active === key ? 'active' : ''}`}
              href={href}
              onClick={() => setMobileMenuOpen(false)}
              title={collapsed ? label : undefined}
              aria-label={label}
            >
              <Icon size={19} />
              <span className="nav-label">{label}</span>
              <span className="nav-tooltip" role="tooltip">
                {label}
              </span>
            </Link>
          ))}
        </nav>
        <p className="nav-caption settings-caption">PREFERENCES</p>
        <nav className="side-nav settings-nav" aria-label="Preferences">
          <Link
            className={`nav-link ${active === 'settings' ? 'active' : ''}`}
            href="/settings"
            onClick={() => setMobileMenuOpen(false)}
            title={collapsed ? 'Settings' : undefined}
            aria-label="Settings"
          >
            <SettingsIcon size={19} />
            <span className="nav-label">Settings</span>
            <span className="nav-tooltip" role="tooltip">
              Settings
            </span>
          </Link>
        </nav>
        <button
          type="button"
          className="nav-link logout-link"
          onClick={() => {
            setMobileMenuOpen(false);
            setLogoutOpen(true);
          }}
          title={collapsed ? 'Logout' : undefined}
          aria-label="Logout"
        >
          <LogOut size={19} />
          <span className="nav-label">Logout</span>
          <span className="nav-tooltip" role="tooltip">
            Logout
          </span>
        </button>
        <div className="sidebar-user">
          {photo ? (
            <img className="avatar-photo" src={photo} alt="Profile" />
          ) : (
            <div className="avatar">{initials || 'SA'}</div>
          )}
          <div className="sidebar-user-copy">
            <strong>{name}</strong>
            <small>{email}</small>
          </div>
        </div>
      </aside>
      <main className="main-content">{children}</main>
      <ConfirmDialog
        open={logoutOpen}
        title="Log out of Project Tracker?"
        description="You will need to log in again to access your projects and tasks."
        confirmLabel="Log out"
        busy={logoutBusy}
        onCancel={() => setLogoutOpen(false)}
        onConfirm={logout}
      />
    </div>
  );
}
