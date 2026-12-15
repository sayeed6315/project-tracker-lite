<<<<<<< HEAD
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CheckSquare, Eye, EyeOff } from "lucide-react";
import { announceAuthChange } from "@/context/WorkspaceContext";
=======
'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { CheckSquare, Eye, EyeOff } from 'lucide-react';
import { announceAuthChange } from '@/context/WorkspaceContext';
>>>>>>> 0dca377 (Changes done)

const slides = [
  {
    image:
<<<<<<< HEAD
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
    title: "Bring your projects together",
    description: "Keep project details, updates and next steps in one place.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=85",
    title: "Make progress you can see",
    description: "Organise your work and focus on what matters next.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1400&q=85",
    title: "Stay on top of every task",
    description: "Turn big goals into clear, manageable steps.",
=======
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85',
    title: 'Bring your projects together',
    description: 'Keep project details, updates and next steps in one place.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=85',
    title: 'Make progress you can see',
    description: 'Organise your work and focus on what matters next.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1400&q=85',
    title: 'Stay on top of every task',
    description: 'Turn big goals into clear, manageable steps.',
>>>>>>> 0dca377 (Changes done)
  },
];

export default function AuthPage({ mode }) {
<<<<<<< HEAD
  const signup = mode === "signup";
  const [slide, setSlide] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const timer = setInterval(
      () => setSlide((current) => (current + 1) % slides.length),
      5000,
    );
=======
  const signup = mode === 'signup';
  const [slide, setSlide] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [terms, setTerms] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const timer = setInterval(() => setSlide((current) => (current + 1) % slides.length), 5000);
>>>>>>> 0dca377 (Changes done)
    return () => clearInterval(timer);
  }, []);
  async function submit(event) {
    event.preventDefault();
<<<<<<< HEAD
    setError("");
    if (signup && !terms) {
      setError("Please accept the terms and conditions.");
=======
    setError('');
    if (signup && !terms) {
      setError('Please accept the terms and conditions.');
>>>>>>> 0dca377 (Changes done)
      return;
    }
    setLoading(true);
    try {
<<<<<<< HEAD
      const response = await fetch(
        signup ? "/api/auth/register" : "/api/auth/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            signup
              ? { firstName, lastName, email, password }
              : { email, password },
          ),
        },
      );
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.message || "Authentication failed.");
      announceAuthChange();
      window.location.href = "/dashboard";
    } catch (err) {
      setError(err.message || "Something went wrong.");
=======
      const response = await fetch(signup ? '/api/auth/register' : '/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          signup ? { firstName, lastName, email, password } : { email, password },
        ),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Authentication failed.');
      announceAuthChange();
      window.location.href = '/dashboard';
    } catch (err) {
      setError(err.message || 'Something went wrong.');
>>>>>>> 0dca377 (Changes done)
    } finally {
      setLoading(false);
    }
  }
  return (
    <main className="auth-shell">
      <section className="auth-card">
        <div
          className="auth-visual"
          style={{
            backgroundImage: `linear-gradient(180deg,rgba(22,20,39,.08),rgba(22,20,39,.84)),url("${slides[slide].image}")`,
          }}
        >
          <Link href="/login" className="brand brand-light">
            <span className="brand-mark">
              <CheckSquare size={20} />
            </span>
            <span>Project Tracker</span>
          </Link>
          <div className="visual-copy">
            <p className="eyebrow">PLAN · ORGANISE · COMPLETE</p>
            <h2>{slides[slide].title}</h2>
            <p>{slides[slide].description}</p>
          </div>
          <div className="slide-dots">
            {slides.map((item, index) => (
              <button
                key={item.title}
<<<<<<< HEAD
                className={`slide-dot ${slide === index ? "active" : ""}`}
=======
                className={`slide-dot ${slide === index ? 'active' : ''}`}
>>>>>>> 0dca377 (Changes done)
                onClick={() => setSlide(index)}
                aria-label={`Show slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
        <div className="auth-form-side">
          <div className="auth-top-link">
<<<<<<< HEAD
            <span>
              {signup ? "Already have an account?" : "New to Project Tracker?"}
            </span>{" "}
            <Link href={signup ? "/login" : "/signup"}>
              {signup ? "Log in" : "Create account"}
            </Link>
          </div>
          <div className="auth-form-wrap">
            <p className="eyebrow accent">
              WELCOME {signup ? "ABOARD" : "BACK"}
            </p>
            <h1>{signup ? "Create your account" : "Log in to your account"}</h1>
            <p className="form-intro">
              {signup
                ? "Enter your details to set up your workspace."
                : "Enter your details to continue to your workspace."}
=======
            <span>{signup ? 'Already have an account?' : 'New to Project Tracker?'}</span>{' '}
            <Link href={signup ? '/login' : '/signup'}>{signup ? 'Log in' : 'Create account'}</Link>
          </div>
          <div className="auth-form-wrap">
            <p className="eyebrow accent">WELCOME {signup ? 'ABOARD' : 'BACK'}</p>
            <h1>{signup ? 'Create your account' : 'Log in to your account'}</h1>
            <p className="form-intro">
              {signup
                ? 'Enter your details to set up your workspace.'
                : 'Enter your details to continue to your workspace.'}
>>>>>>> 0dca377 (Changes done)
            </p>
            <form className="auth-form" onSubmit={submit}>
              {signup && (
                <div className="name-fields">
                  <label>
                    First name
                    <input
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="First name"
                      required
                    />
                  </label>
                  <label>
                    Last name <span className="muted">(optional)</span>
                    <input
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Last name"
                    />
                  </label>
                </div>
              )}
              <label>
                Email address
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </label>
              <label>
                Password
                <span className="password-wrap">
                  <input
<<<<<<< HEAD
                    type={showPassword ? "text" : "password"}
=======
                    type={showPassword ? 'text' : 'password'}
>>>>>>> 0dca377 (Changes done)
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    minLength={signup ? 8 : undefined}
                    required
                  />
                  <button
                    type="button"
                    className="show-password"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
<<<<<<< HEAD
                    <span>{showPassword ? "Hide" : "Show"}</span>
=======
                    <span>{showPassword ? 'Hide' : 'Show'}</span>
>>>>>>> 0dca377 (Changes done)
                  </button>
                </span>
              </label>
              {signup && (
                <label className="terms-row">
                  <input
                    type="checkbox"
                    checked={terms}
                    onChange={(e) => setTerms(e.target.checked)}
<<<<<<< HEAD
                  />{" "}
=======
                  />{' '}
>>>>>>> 0dca377 (Changes done)
                  <span>
                    I agree to the <a href="#terms">terms and conditions</a>.
                  </span>
                </label>
              )}
              {error && (
                <p className="error-message" role="alert">
                  {error}
                </p>
              )}
<<<<<<< HEAD
              <button
                className="primary-button auth-submit"
                type="submit"
                disabled={loading}
              >
                {loading
                  ? "Please wait..."
                  : signup
                    ? "Create account"
                    : "Log in"}
              </button>
            </form>
            <p className="auth-note">
              Project Tracker Lite · Simple project organisation
            </p>
=======
              <button className="primary-button auth-submit" type="submit" disabled={loading}>
                {loading ? 'Please wait...' : signup ? 'Create account' : 'Log in'}
              </button>
            </form>
            <p className="auth-note">Project Tracker Lite · Simple project organisation</p>
>>>>>>> 0dca377 (Changes done)
          </div>
        </div>
      </section>
    </main>
  );
}
