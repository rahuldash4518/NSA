/**
 * Frontend authentication service abstraction for NSA.
 * Uses localStorage session simulation for the frontend prototype phase.
 * Future backend integration: replace with OAuth / JWT / API calls without modifying UI components.
 */

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  organization: string;
  role: string;
  mode: 'frontend-simulation';
}

const SESSION_KEY = 'nsa_prototype_auth_session';

export function getStoredSession(): AuthUser | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export async function signInWithCredentials(params: {
  email: string;
  password: string;
  remember?: boolean;
}): Promise<AuthUser> {
  await new Promise((resolve) => setTimeout(resolve, 550));

  const email = params.email.trim().toLowerCase();
  const localPart = email.split('@')[0] || 'analyst';
  const displayName = localPart
    .split(/[._-]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');

  const domainPart = (email.split('@')[1] || 'enterprise.example').split('.')[0];
  const organization = domainPart.charAt(0).toUpperCase() + domainPart.slice(1);

  const user: AuthUser = {
    id: `usr_${Math.random().toString(36).slice(2, 9)}`,
    name: displayName || 'Security Analyst',
    email,
    organization: `${organization} (Prototype Session)`,
    role: 'Network Security Evaluator',
    mode: 'frontend-simulation',
  };

  if (params.remember !== false) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  }
  return user;
}

export async function signInDemoPreview(): Promise<AuthUser> {
  return signInWithCredentials({
    email: 'evaluator@nsa-preview.local',
    password: 'prototype-preview-session',
    remember: true,
  });
}

export function clearStoredSession(): void {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore storage access errors
  }
}
