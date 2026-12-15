<<<<<<< HEAD
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
=======
'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
>>>>>>> 0dca377 (Changes done)
import {
  LayoutDashboard,
  FolderKanban,
  Settings as SettingsIcon,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  LogOut,
<<<<<<< HEAD
} from "lucide-react";
import { announceAuthChange, useWorkspace } from "@/context/WorkspaceContext";
import ConfirmDialog from "./ConfirmDialog";

export default function AppShell({ active, children }) {
  const { user, refreshWorkspace, loading } = useWorkspace();
  const name = user?.name || "";
  const photo = user?.photo || "";
  const email = user?.email || "";
  const [collapsed, setCollapsed] = useState(() =>
    typeof window !== "undefined"
      ? Boolean(window.__projectTrackerLastSidebarCollapsed)
      : false,
  );
=======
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
>>>>>>> 0dca377 (Changes done)
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [logoutBusy, setLogoutBusy] = useState(false);

  useEffect(() => {
    if (!user?.id) return;
    window.__projectTrackerSidebarByUser ||= {};
    const saved = window.__projectTrackerSidebarByUser[user.id];
<<<<<<< HEAD
    const initial =
      saved === undefined
        ? Boolean(user?.preferences?.sidebarCollapsed)
        : saved;
    window.__projectTrackerSidebarByUser[user.id] = initial;
    window.__projectTrackerLastSidebarCollapsed = initial;
    setCollapsed(initial);
    document.documentElement.dataset.theme =
      user?.preferences?.theme || "light";
=======
    const initial = saved === undefined ? Boolean(user?.preferences?.sidebarCollapsed) : saved;
    window.__projectTrackerSidebarByUser[user.id] = initial;
    window.__projectTrackerLastSidebarCollapsed = initial;
    setCollapsed(initial);
    document.documentElement.dataset.theme = user?.preferences?.theme || 'light';
>>>>>>> 0dca377 (Changes done)
  }, [user?.id, user?.preferences?.sidebarCollapsed, user?.preferences?.theme]);

  useEffect(() => {
    if (!loading && !user) {
<<<<<<< HEAD
      window.location.replace("/login");
      return;
    }
    if (!user) {
      // The provider owns authentication state and clears workspace data on account changes.
      return;
    }
    const onProfileUpdated = () => refreshWorkspace();
    window.addEventListener("profile-updated", onProfileUpdated);
    return () =>
      window.removeEventListener("profile-updated", onProfileUpdated);
=======
      window.location.replace('/login');
      return;
    }
    if (!user) {
      return;
    }
    const onProfileUpdated = () => refreshWorkspace();
    window.addEventListener('profile-updated', onProfileUpdated);
    return () => window.removeEventListener('profile-updated', onProfileUpdated);
>>>>>>> 0dca377 (Changes done)
  }, [user, loading, refreshWorkspace]);

  function toggleSidebar() {
    const next = !collapsed;
    setCollapsed(next);
    window.__projectTrackerSidebarByUser ||= {};
    window.__projectTrackerSidebarByUser[user.id] = next;
    window.__projectTrackerLastSidebarCollapsed = next;
<<<<<<< HEAD
    fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
=======
    fetch('/api/auth/me', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
>>>>>>> 0dca377 (Changes done)
      body: JSON.stringify({ preferences: { sidebarCollapsed: next } }),
    }).catch(() => {});
  }

  async function logout() {
    setLogoutBusy(true);
    try {
<<<<<<< HEAD
      const response = await fetch("/api/auth/logout", { method: "POST" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Unable to log out.");
      announceAuthChange();
      window.location.href = "/login";
    } catch (error) {
      window.alert(error.message || "Unable to log out. Please try again.");
=======
      const response = await fetch('/api/auth/logout', { method: 'POST' });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to log out.');
      announceAuthChange();
      window.location.href = '/login';
    } catch (error) {
      window.alert(error.message || 'Unable to log out. Please try again.');
>>>>>>> 0dca377 (Changes done)
      setLogoutBusy(false);
      setLogoutOpen(false);
    }
  }

  const initials = name
<<<<<<< HEAD
    .split(" ")
    .map((part) => part[0])
    .join("")
=======
    .split(' ')
    .map((part) => part[0])
    .join('')
>>>>>>> 0dca377 (Changes done)
    .slice(0, 2)
    .toUpperCase();
  const navItems = [
    {
<<<<<<< HEAD
      href: "/dashboard",
      key: "dashboard",
      label: "Dashboard",
      Icon: LayoutDashboard,
    },
    {
      href: "/projects",
      key: "projects",
      label: "Projects",
      Icon: FolderKanban,
    },
    {
      href: "/settings",
      key: "settings",
      label: "Settings",
=======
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
>>>>>>> 0dca377 (Changes done)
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
<<<<<<< HEAD
    <div className={`app-shell ${collapsed ? "sidebar-collapsed" : ""}`}>
      <aside className="sidebar">
        <div className="sidebar-top-row">
          <Link
            href="/dashboard"
            className="brand"
            aria-label="Project Tracker home"
          >
=======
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
>>>>>>> 0dca377 (Changes done)
            <span className="brand-mark">
              <CheckSquare size={20} />
            </span>
            <span>Project Tracker</span>
          </Link>
          <button
            className="sidebar-toggle"
            onClick={toggleSidebar}
<<<<<<< HEAD
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
=======
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
>>>>>>> 0dca377 (Changes done)
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>
        <p className="nav-caption">WORKSPACE</p>
        <nav className="side-nav" aria-label="Main navigation">
          {navItems.slice(0, 2).map(({ href, key, label, Icon }) => (
            <Link
              key={key}
<<<<<<< HEAD
              className={`nav-link ${active === key ? "active" : ""}`}
              href={href}
=======
              className={`nav-link ${active === key ? 'active' : ''}`}
              href={href}
              onClick={() => setMobileMenuOpen(false)}
>>>>>>> 0dca377 (Changes done)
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
<<<<<<< HEAD
            className={`nav-link ${active === "settings" ? "active" : ""}`}
            href="/settings"
            title={collapsed ? "Settings" : undefined}
=======
            className={`nav-link ${active === 'settings' ? 'active' : ''}`}
            href="/settings"
            onClick={() => setMobileMenuOpen(false)}
            title={collapsed ? 'Settings' : undefined}
>>>>>>> 0dca377 (Changes done)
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
<<<<<<< HEAD
          onClick={() => setLogoutOpen(true)}
          title={collapsed ? "Logout" : undefined}
=======
          onClick={() => {
            setMobileMenuOpen(false);
            setLogoutOpen(true);
          }}
          title={collapsed ? 'Logout' : undefined}
>>>>>>> 0dca377 (Changes done)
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
<<<<<<< HEAD
            <div className="avatar">{initials || "SA"}</div>
=======
            <div className="avatar">{initials || 'SA'}</div>
>>>>>>> 0dca377 (Changes done)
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
