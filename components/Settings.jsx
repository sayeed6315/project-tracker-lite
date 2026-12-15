<<<<<<< HEAD
"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, UserRound, Bell, Sun, Info, Eye } from "lucide-react";
import AppShell from "./AppShell";
import { useWorkspace } from "@/context/WorkspaceContext";
import { withThemePreference } from "@/lib/themePreference";

export default function Settings() {
  const { user, setUser } = useWorkspace();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [theme, setTheme] = useState("light");
  const [photo, setPhoto] = useState("");
=======
'use client';

import { useEffect, useRef, useState } from 'react';
import { Camera, UserRound, Bell, Sun, Info, Eye } from 'lucide-react';
import AppShell from './AppShell';
import { useWorkspace } from '@/context/WorkspaceContext';
import { withThemePreference } from '@/lib/themePreference';

export default function Settings() {
  const { user, setUser } = useWorkspace();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [theme, setTheme] = useState('light');
  const [photo, setPhoto] = useState('');
>>>>>>> 0dca377 (Changes done)
  const [notifications, setNotifications] = useState(true);
  const fileRef = useRef(null);
  const themeSaveQueue = useRef(Promise.resolve());
  const themeSaveVersion = useRef(0);
<<<<<<< HEAD
  const lastSavedTheme = useRef("light");
  useEffect(() => {
    setName(user?.name || "");
    setEmail(user?.email || "");
    setPhoto(user?.photo || "");
  }, [user]);
  useEffect(() => {
    const prefs = user?.preferences || {};
    const nextTheme = prefs.theme || "light";
=======
  const lastSavedTheme = useRef('light');
  useEffect(() => {
    setName(user?.name || '');
    setEmail(user?.email || '');
    setPhoto(user?.photo || '');
  }, [user]);
  useEffect(() => {
    const prefs = user?.preferences || {};
    const nextTheme = prefs.theme || 'light';
>>>>>>> 0dca377 (Changes done)
    setTheme(nextTheme);
    setNotifications(prefs.notifications !== false);
    document.documentElement.dataset.theme = nextTheme;
  }, [user?.id, user?.preferences]);
  useEffect(() => {
<<<<<<< HEAD
    if (user?.id) lastSavedTheme.current = user.preferences?.theme || "light";
  }, [user?.id]);
  async function savePreferences(patch) {
    const response = await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ preferences: patch }),
    });
    const data = await response.json();
    if (!response.ok)
      throw new Error(data.message || "Unable to save preferences.");
=======
    if (user?.id) lastSavedTheme.current = user.preferences?.theme || 'light';
  }, [user?.id]);
  async function savePreferences(patch) {
    const response = await fetch('/api/auth/me', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ preferences: patch }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Unable to save preferences.');
>>>>>>> 0dca377 (Changes done)
    return data.user;
  }
  async function changeTheme(value) {
    const requestVersion = ++themeSaveVersion.current;
<<<<<<< HEAD

    // Keep the UI and shared app state in sync immediately. AppShell reads
    // this shared value when navigating between pages.
    setTheme(value);
    setUser((current) => withThemePreference(current, value));
    document.documentElement.dataset.theme = value;

    // Serialize preference writes so rapid theme changes cannot finish in
    // the database out of order.
=======
    setTheme(value);
    setUser((current) => withThemePreference(current, value));
    document.documentElement.dataset.theme = value;
>>>>>>> 0dca377 (Changes done)
    const saveRequest = themeSaveQueue.current
      .catch(() => {})
      .then(() => savePreferences({ theme: value }));
    themeSaveQueue.current = saveRequest;

    try {
      const updatedUser = await saveRequest;
      lastSavedTheme.current = value;
      if (requestVersion === themeSaveVersion.current && updatedUser) {
        setUser((current) =>
          current?.id === updatedUser.id
            ? {
                ...current,
                ...updatedUser,
                preferences: {
                  ...(current.preferences || {}),
                  ...(updatedUser.preferences || {}),
                  theme: value,
                },
              }
            : current,
        );
      }
    } catch {
      if (requestVersion === themeSaveVersion.current) {
        const fallbackTheme = lastSavedTheme.current;
        setTheme(fallbackTheme);
        setUser((current) => withThemePreference(current, fallbackTheme));
        document.documentElement.dataset.theme = fallbackTheme;
<<<<<<< HEAD
        alert(
          "Unable to save theme preference. Your previous theme has been restored.",
        );
=======
        alert('Unable to save theme preference. Your previous theme has been restored.');
>>>>>>> 0dca377 (Changes done)
      }
    }
  }
  async function saveProfile(event) {
    event.preventDefault();
    const parts = name.trim().split(/\s+/);
<<<<<<< HEAD
    const response = await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName: parts[0] || "",
        lastName: parts.slice(1).join(" "),
=======
    const response = await fetch('/api/auth/me', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: parts[0] || '',
        lastName: parts.slice(1).join(' '),
>>>>>>> 0dca377 (Changes done)
        email,
      }),
    });
    if (!response.ok) {
<<<<<<< HEAD
      alert("Unable to save profile.");
      return;
    }
    window.dispatchEvent(new Event("profile-updated"));
    alert("Profile details saved.");
=======
      alert('Unable to save profile.');
      return;
    }
    window.dispatchEvent(new Event('profile-updated'));
    alert('Profile details saved.');
>>>>>>> 0dca377 (Changes done)
  }
  function uploadPhoto(event) {
    const file = event.target.files?.[0];
    if (!file) return;
<<<<<<< HEAD
    if (
      !["image/png", "image/jpeg", "image/webp", "image/gif"].includes(
        file.type,
      )
    ) {
      alert("Please choose a PNG, JPEG, WebP or GIF image.");
      event.target.value = "";
      return;
    }
    if (file.size > 1_000_000) {
      alert("Please choose an image smaller than 1 MB.");
      event.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => alert("Unable to read this image file.");
    reader.onload = async () => {
      try {
        const value = reader.result;
        const response = await fetch("/api/auth/me", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ photo: value }),
        });
        const data = await response.json();
        if (!response.ok)
          throw new Error(data.message || "Unable to save photo.");
        setPhoto(data.user.photo || "");
        window.dispatchEvent(new Event("profile-updated"));
      } catch (error) {
        alert(error.message || "Unable to save photo.");
      } finally {
        event.target.value = "";
=======
    if (!['image/png', 'image/jpeg', 'image/webp', 'image/gif'].includes(file.type)) {
      alert('Please choose a PNG, JPEG, WebP or GIF image.');
      event.target.value = '';
      return;
    }
    if (file.size > 1_000_000) {
      alert('Please choose an image smaller than 1 MB.');
      event.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => alert('Unable to read this image file.');
    reader.onload = async () => {
      try {
        const value = reader.result;
        const response = await fetch('/api/auth/me', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ photo: value }),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Unable to save photo.');
        setPhoto(data.user.photo || '');
        window.dispatchEvent(new Event('profile-updated'));
      } catch (error) {
        alert(error.message || 'Unable to save photo.');
      } finally {
        event.target.value = '';
>>>>>>> 0dca377 (Changes done)
      }
    };
    reader.readAsDataURL(file);
  }
  async function removePhoto() {
    try {
<<<<<<< HEAD
      const response = await fetch("/api/auth/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ photo: "" }),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.message || "Unable to remove photo.");
      setPhoto("");
      window.dispatchEvent(new Event("profile-updated"));
    } catch (error) {
      alert(error.message || "Unable to remove photo.");
=======
      const response = await fetch('/api/auth/me', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ photo: '' }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to remove photo.');
      setPhoto('');
      window.dispatchEvent(new Event('profile-updated'));
    } catch (error) {
      alert(error.message || 'Unable to remove photo.');
>>>>>>> 0dca377 (Changes done)
    }
  }
  function toggleNotifications(value) {
    setNotifications(value);
    savePreferences({ notifications: value }).catch(() => {
      setNotifications(!value);
<<<<<<< HEAD
      alert("Unable to save notification preference.");
    });
  }
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
=======
      alert('Unable to save notification preference.');
    });
  }
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .join('')
>>>>>>> 0dca377 (Changes done)
    .slice(0, 2)
    .toUpperCase();
  return (
    <AppShell active="settings">
      <header className="page-header">
        <div>
          <p className="eyebrow accent">PREFERENCES</p>
          <h1>Settings</h1>
<<<<<<< HEAD
          <p className="muted">
            Manage your profile and application preferences.
          </p>
=======
          <p className="muted">Manage your profile and application preferences.</p>
>>>>>>> 0dca377 (Changes done)
        </div>
      </header>
      <section className="content-panel settings-panel">
        <div className="settings-section-title">
          <span className="settings-section-icon">
            <UserRound size={19} />
          </span>
          <div>
            <h2>Profile Settings</h2>
            <p className="muted">Manage your profile information.</p>
          </div>
        </div>
        <div className="profile-photo-row">
          {photo ? (
            <img className="profile-photo" src={photo} alt="Your profile" />
          ) : (
<<<<<<< HEAD
            <div className="profile-photo profile-photo-placeholder">
              {initials || "SA"}
            </div>
=======
            <div className="profile-photo profile-photo-placeholder">{initials || 'SA'}</div>
>>>>>>> 0dca377 (Changes done)
          )}
          <div>
            <strong>Profile photo</strong>
            <p className="muted">Upload a photo to personalise your account.</p>
            <div className="photo-actions">
              <button
                className="outline-button button-with-icon"
                type="button"
                onClick={() => fileRef.current?.click()}
              >
                <Camera size={15} /> Change photo
              </button>
              {photo && (
<<<<<<< HEAD
                <button
                  className="text-link"
                  type="button"
                  onClick={removePhoto}
                >
                  Remove
                </button>
              )}
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                hidden
                onChange={uploadPhoto}
              />
=======
                <button className="text-link" type="button" onClick={removePhoto}>
                  Remove
                </button>
              )}
              <input ref={fileRef} type="file" accept="image/*" hidden onChange={uploadPhoto} />
>>>>>>> 0dca377 (Changes done)
            </div>
          </div>
        </div>
        <form className="settings-form profile-form" onSubmit={saveProfile}>
          <label>
            Full name
<<<<<<< HEAD
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
          <label>
            Email address
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
=======
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
          <label>
            Email address
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
>>>>>>> 0dca377 (Changes done)
          </label>
          <button className="primary-button">Save Profile</button>
        </form>
        <div className="settings-divider" />
        <div className="settings-section-title">
          <span className="settings-section-icon">
            <Sun size={19} />
          </span>
          <div>
            <h2>Appearance</h2>
            <p className="muted">Choose how Project Tracker looks.</p>
          </div>
        </div>
        <div className="theme-options">
          <button
            type="button"
<<<<<<< HEAD
            className={`theme-option ${theme === "light" ? "selected" : ""}`}
            onClick={() => changeTheme("light")}
=======
            className={`theme-option ${theme === 'light' ? 'selected' : ''}`}
            onClick={() => changeTheme('light')}
>>>>>>> 0dca377 (Changes done)
          >
            <span className="theme-preview light-preview" />
            <span>
              <strong>Light mode</strong>
              <small>Soft cool colours</small>
            </span>
<<<<<<< HEAD
            {theme === "light" && (
              <span className="selected-mark">Selected</span>
            )}
          </button>
          <button
            type="button"
            className={`theme-option ${theme === "dark" ? "selected" : ""}`}
            onClick={() => changeTheme("dark")}
=======
            {theme === 'light' && <span className="selected-mark">Selected</span>}
          </button>
          <button
            type="button"
            className={`theme-option ${theme === 'dark' ? 'selected' : ''}`}
            onClick={() => changeTheme('dark')}
>>>>>>> 0dca377 (Changes done)
          >
            <span className="theme-preview dark-preview" />
            <span>
              <strong>Dark mode</strong>
              <small>Comfortable in low light</small>
            </span>
<<<<<<< HEAD
            {theme === "dark" && (
              <span className="selected-mark">Selected</span>
            )}
=======
            {theme === 'dark' && <span className="selected-mark">Selected</span>}
>>>>>>> 0dca377 (Changes done)
          </button>
        </div>
        <div className="settings-divider" />
        <div className="settings-section-title">
          <span className="settings-section-icon">
            <Bell size={19} />
          </span>
          <div>
            <h2>Notifications</h2>
            <p className="muted">Manage notification preferences.</p>
          </div>
        </div>
        <label className="toggle-row">
          <span>
            <strong>Project reminders</strong>
            <small>Show reminders for upcoming project due dates.</small>
          </span>
          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => toggleNotifications(e.target.checked)}
          />
        </label>
        <div className="settings-divider" />
        <div className="settings-section-title">
          <span className="settings-section-icon">
            <Info size={19} />
          </span>
          <div>
            <h2>About</h2>
            <p className="muted">Learn more about this application.</p>
          </div>
        </div>
        <div className="about-card">
          <div className="brand-mark">
            <Eye size={19} />
          </div>
          <div>
            <strong>Project Tracker Lite</strong>
            <p className="muted">
<<<<<<< HEAD
              A simple workspace to organise projects, manage tasks and follow
              progress.
=======
              A simple workspace to organise projects, manage tasks and follow progress.
>>>>>>> 0dca377 (Changes done)
            </p>
            <small>Version 1.1.0 · Portfolio assignment</small>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
