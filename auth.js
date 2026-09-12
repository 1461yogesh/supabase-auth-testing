import { supabase } from './supabaseClient.js';

/**
 * Route Guard: Dashboard (/dashboard/)
 * Verifies active session. Redirects to /login/ if unauthenticated.
 */
export async function requireAuth() {
  try {
    const { data: { session }, error } = await supabase.auth.getSession();

    if (error || !session) {
      window.location.replace('/login/');
      return null;
    }

    populateDashboard(session);
    document.body.classList.remove('auth-pending');

    supabase.auth.onAuthStateChange((event, currentSession) => {
      if (event === 'SIGNED_OUT' || !currentSession) {
        window.location.replace('/login/');
      }
    });

    return session;
  } catch (err) {
    console.error('Auth verification error:', err);
    window.location.replace('/login/');
    return null;
  }
}

/**
 * Route Guard: Public Auth Pages (/login/, /signup/, /forgot-password/)
 * Redirects authenticated users directly to /dashboard/.
 */
export async function redirectIfAuthenticated() {
  try {
    const { data: { session } } = await supabase.auth.getSession();

    if (session) {
      window.location.replace('/dashboard/');
      return;
    }

    document.body.classList.remove('auth-pending');
  } catch (err) {
    console.error('Session verification error:', err);
    document.body.classList.remove('auth-pending');
  }
}

/**
 * Route Guard: Update Password (/update-password/)
 * Ensures user arrives with a valid recovery token/session.
 */
export async function requireRecoverySession() {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    const hasRecoveryHash = window.location.hash.includes('type=recovery') || 
                            window.location.search.includes('code=');

    if (!session && !hasRecoveryHash) {
      window.location.replace('/forgot-password/');
      return;
    }

    // Capture recovery event if session is actively establishing from URL tokens
    supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') {
        window.location.replace('/login/');
      }
    });

    document.body.classList.remove('auth-pending');
  } catch (err) {
    console.error('Recovery validation error:', err);
    window.location.replace('/forgot-password/');
  }
}

/**
 * Authenticate with Email & Password
 */
export async function signInUser(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password: password,
  });

  if (error) throw error;
  return data;
}

/**
 * Register a new User
 */
export async function signUpUser(email, password) {
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password: password,
  });

  if (error) throw error;
  return data;
}

/**
 * Send Password Reset Email with redirect back to /update-password/
 */
export async function sendPasswordReset(email) {
  const redirectTarget = `${window.location.origin}/update-password/`;
  const { data, error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
    redirectTo: redirectTarget,
  });

  if (error) throw error;
  return data;
}

/**
 * Update authenticated user's password
 */
export async function updateUserPassword(newPassword) {
  const { data, error } = await supabase.auth.updateUser({
    password: newPassword,
  });

  if (error) throw error;
  return data;
}

/**
 * Terminate user session
 */
export async function signOutUser() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  } catch (err) {
    console.error('Sign-out error:', err.message);
  } finally {
    window.location.replace('/login/');
  }
}

/**
 * Populate DOM with user data on Dashboard
 */
function populateDashboard(session) {
  const user = session.user;

  const emailEl = document.getElementById('user-email');
  const idEl = document.getElementById('user-id');
  const lastSignInEl = document.getElementById('user-last-sign-in');
  const sessionCreatedEl = document.getElementById('session-created-at');

  if (emailEl) emailEl.textContent = user.email || 'N/A';
  if (idEl) idEl.textContent = user.id || 'N/A';
  if (lastSignInEl) {
    lastSignInEl.textContent = user.last_sign_in_at
      ? new Date(user.last_sign_in_at).toLocaleString()
      : 'Initial Session';
  }
  if (sessionCreatedEl) {
    sessionCreatedEl.textContent = new Date().toLocaleTimeString();
  }
}