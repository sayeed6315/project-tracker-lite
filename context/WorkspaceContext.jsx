<<<<<<< HEAD
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

const WorkspaceContext = createContext(null);
const AUTH_EVENT_KEY = "project-tracker-auth-event";

export function announceAuthChange() {
  if (typeof window === "undefined") return;
=======
'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const WorkspaceContext = createContext(null);
const AUTH_EVENT_KEY = 'project-tracker-auth-event';

export function announceAuthChange() {
  if (typeof window === 'undefined') return;
>>>>>>> 0dca377 (Changes done)

  const event = {
    at: Date.now(),
    id: Math.random().toString(36).slice(2),
  };

  try {
    localStorage.setItem(AUTH_EVENT_KEY, JSON.stringify(event));
<<<<<<< HEAD
  } catch {
    /* Storage may be unavailable; current tab still reloads below. */
  }

  window.dispatchEvent(new Event("project-tracker-auth-change"));
=======
  } catch {}

  window.dispatchEvent(new Event('project-tracker-auth-change'));
>>>>>>> 0dca377 (Changes done)
}

export function WorkspaceProvider({ children }) {
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const requestVersion = useRef(0);
  const hasCompletedInitialLoad = useRef(false);

  const refreshWorkspace = useCallback(async () => {
    const version = ++requestVersion.current;
<<<<<<< HEAD

    // Keep the current authenticated shell visible during background refreshes.
    // The full-page session state is reserved for the initial auth check.
=======
>>>>>>> 0dca377 (Changes done)
    if (!hasCompletedInitialLoad.current) {
      setLoading(true);
    }

    try {
<<<<<<< HEAD
      const userResponse = await fetch("/api/auth/me", {
        cache: "no-store",
        credentials: "same-origin",
=======
      const userResponse = await fetch('/api/auth/me', {
        cache: 'no-store',
        credentials: 'same-origin',
>>>>>>> 0dca377 (Changes done)
      });

      if (!userResponse.ok) {
        if (version === requestVersion.current) {
          setUser(null);
          setProjects([]);
        }

        return null;
      }

      const userData = await userResponse.json();

      if (version !== requestVersion.current) return null;

      const currentUser = userData.user;
      setUser(currentUser);

<<<<<<< HEAD
      const projectsResponse = await fetch("/api/projects", {
        cache: "no-store",
        credentials: "same-origin",
      });

      if (!projectsResponse.ok) {
        throw new Error("Unable to load workspace projects.");
=======
      const projectsResponse = await fetch('/api/projects', {
        cache: 'no-store',
        credentials: 'same-origin',
      });

      if (!projectsResponse.ok) {
        throw new Error('Unable to load workspace projects.');
>>>>>>> 0dca377 (Changes done)
      }

      const projectsData = await projectsResponse.json();

      if (version !== requestVersion.current) return null;

      setProjects(projectsData.projects || []);

      return currentUser;
    } catch {
      if (version === requestVersion.current) {
        setProjects([]);
      }

      return null;
    } finally {
      if (version === requestVersion.current) {
        hasCompletedInitialLoad.current = true;
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    refreshWorkspace();

    const onAuthChange = () => refreshWorkspace();

    const onStorage = (event) => {
      if (event.key === AUTH_EVENT_KEY) {
        refreshWorkspace();
      }
    };

<<<<<<< HEAD
    window.addEventListener("project-tracker-auth-change", onAuthChange);
    window.addEventListener("storage", onStorage);
=======
    window.addEventListener('project-tracker-auth-change', onAuthChange);
    window.addEventListener('storage', onStorage);
>>>>>>> 0dca377 (Changes done)

    return () => {
      requestVersion.current += 1;

<<<<<<< HEAD
      window.removeEventListener("project-tracker-auth-change", onAuthChange);
      window.removeEventListener("storage", onStorage);
=======
      window.removeEventListener('project-tracker-auth-change', onAuthChange);
      window.removeEventListener('storage', onStorage);
>>>>>>> 0dca377 (Changes done)
    };
  }, [refreshWorkspace]);

  const value = {
    user,
    setUser,
    projects,
    setProjects,
    loading,
    refreshWorkspace,
  };

<<<<<<< HEAD
  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  );
=======
  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
>>>>>>> 0dca377 (Changes done)
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);

  if (!context) {
<<<<<<< HEAD
    throw new Error("useWorkspace must be used inside WorkspaceProvider.");
=======
    throw new Error('useWorkspace must be used inside WorkspaceProvider.');
>>>>>>> 0dca377 (Changes done)
  }

  return context;
}
