// Email/password sign-in via Firebase Auth. After sign-in, useAuth checks
// users/{uid}.role === "admin" before RequireAdmin lets the user through.
// Forgot password uses Firebase's sendPasswordResetEmail.

import { useState, type FormEvent } from "react";
import { sendPasswordResetEmail, signInWithEmailAndPassword } from "firebase/auth";
import { FirebaseError } from "firebase/app";
import { auth } from "./firebase";
import "./AdminLogin.css";

type AdminLoginProps = {
  onSuccess?: () => void;
};

type LoginView = "signin" | "reset";

const INVALID_CREDENTIAL_CODES = ["auth/user-not-found", "auth/wrong-password", "auth/invalid-credential"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function signInErrorMessage(err: unknown): string {
  const code = err instanceof FirebaseError ? err.code : "";
  if (INVALID_CREDENTIAL_CODES.includes(code)) return "Invalid email or password.";
  if (code === "auth/too-many-requests") return "Too many attempts. Try again later.";
  if (code === "auth/invalid-email") return "Enter a valid email address.";
  return "Sign-in failed. Check your connection.";
}

function resetErrorMessage(err: unknown): string {
  const code = err instanceof FirebaseError ? err.code : "";
  if (code === "auth/invalid-email" || code === "auth/missing-email") return "Enter a valid email address.";
  if (code === "auth/too-many-requests") return "Too many attempts. Try again later.";
  return "Could not send the reset email. Check your connection.";
}

export default function AdminLogin({ onSuccess }: AdminLoginProps) {
  const [view, setView] = useState<LoginView>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [resetSent, setResetSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const showSignIn = () => {
    setView("signin");
    setError(null);
    setResetSent(false);
    setLoading(false);
  };

  const showReset = () => {
    setView("reset");
    setError(null);
    setResetSent(false);
    setLoading(false);
  };

  const handleSignIn = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      onSuccess?.();
    } catch (err) {
      setError(signInErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    setError(null);
    setResetSent(false);

    if (!EMAIL_PATTERN.test(trimmed)) {
      setError("Enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, trimmed);
      setResetSent(true);
    } catch (err) {
      const code = err instanceof FirebaseError ? err.code : "";
      // Treat unknown accounts as success so the form does not reveal which emails exist.
      if (code === "auth/user-not-found") {
        setResetSent(true);
      } else {
        setError(resetErrorMessage(err));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-root">
      <div className="login-backdrop" />

      <div className="login-card">
        <div className="login-eyebrow">Portfolio CMS</div>
        {view === "signin" ? (
          <>
            <h1 className="login-title">Admin Access</h1>
            <p className="login-sub">Sign in with your admin account to manage content.</p>

            <form className="login-form" onSubmit={handleSignIn} noValidate>
              <div className="field-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div className="field-group">
                <div className="field-label-row">
                  <label htmlFor="password">Password</label>
                  <button type="button" className="login-text-btn" onClick={showReset}>
                    Forgot password?
                  </button>
                </div>
                <input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
              </div>

              {error && <div className="login-error">{error}</div>}

              <button className="login-btn" type="submit" disabled={loading}>
                {loading ? <span className="spinner" /> : "Sign in"}
              </button>
            </form>
          </>
        ) : (
          <>
            <h1 className="login-title">Reset password</h1>
            <p className="login-sub">
              Enter the email for your admin account. We will send a link to choose a new password.
            </p>

            <form className="login-form" onSubmit={handleReset} noValidate>
              <div className="field-group">
                <label htmlFor="reset-email">Email</label>
                <input
                  id="reset-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  autoFocus
                />
              </div>

              {error && <div className="login-error">{error}</div>}
              {resetSent && (
                <div className="login-success" role="status">
                  If an account exists for that email, a reset link has been sent. Check your inbox.
                </div>
              )}

              <button className="login-btn" type="submit" disabled={loading || resetSent}>
                {loading ? <span className="spinner" /> : resetSent ? "Email sent" : "Send reset link"}
              </button>
            </form>

            <button type="button" className="login-back-btn" onClick={showSignIn}>
              Back to sign in
            </button>
          </>
        )}

        <p className="login-note">
          Only accounts with <code>role: "admin"</code> in the users collection can access the panel.
        </p>
      </div>
    </div>
  );
}
