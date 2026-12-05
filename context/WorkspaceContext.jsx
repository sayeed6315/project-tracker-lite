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

  const event = {
    at: Date.now(),
    id: Math.random().toString(36).slice(2),
  };

  try {
    localStorage.setItem(AUTH_EVENT_KEY, JSON.stringify(event));
  } catch {
    /* Storage may be unavailable; current tab still reloads below. */
  }

  window.dispatchEvent(new Event("project-tracker-auth-change"));
}

export function WorkspaceProvider({ children }) {
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const requestVersion = useRef(0);
  const hasCompletedInitialLoad = useRef(false);

  const refreshWorkspace = useCallback(async () => {
    const version = ++requestVersion.current;

    // Keep the current authenticated shell visible during background refreshes.
    // The full-page session state is reserved for the initial auth check.
    if (!hasCompletedInitialLoad.current) {
      setLoading(true);
    }

    try {
      const userResponse = await fetch("/api/auth/me", {
        cache: "no-store",
        credentials: "same-origin",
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

      const projectsResponse = await fetch("/api/projects", {
        cache: "no-store",
        credentials: "same-origin",
      });

      if (!projectsResponse.ok) {
        throw new Error("Unable to load workspace projects.");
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

    window.addEventListener("project-tracker-auth-change", onAuthChange);
    window.addEventListener("storage", onStorage);

    return () => {
      requestVersion.current += 1;

      window.removeEventListener("project-tracker-auth-change", onAuthChange);
      window.removeEventListener("storage", onStorage);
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

  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);

  if (!context) {
    throw new Error("useWorkspace must be used inside WorkspaceProvider.");
  }

  return context;
}
