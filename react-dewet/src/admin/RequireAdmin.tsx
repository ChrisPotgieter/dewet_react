// Guards the admin panel: shows a spinner while auth resolves, the login form when signed out,
// and an "access denied" screen when signed in without `role: "admin"`.

import type { ReactNode } from "react";
import { signOut } from "firebase/auth";
import { auth } from "./firebase";
import AdminLogin from "./AdminLogin";
import { useAuth } from "./hooks/useAuth";
import "./AdminLogin.css";

type RequireAdminProps = {
  children: ReactNode;
};

export default function RequireAdmin({ children }: RequireAdminProps) {
  const { user, loading, isAdmin, recheck } = useAuth();

  if (loading) {
    return (
      <div className="gate-screen">
        <span className="spinner" />
      </div>
    );
  }

  if (!user) return <AdminLogin />;

  if (!isAdmin) {
    return (
      <div className="gate-screen gate-denied">
        <div className="gate-eyebrow">Access Denied</div>
        <div className="gate-title">Not authorized</div>
        <div className="gate-message">
          Your account <strong>{user.email}</strong> does not have admin privileges. Ask the site owner to set{" "}
          <code>role: "admin"</code> on your user document in Firestore.
        </div>
        {user.roleProblem && <div className="gate-problem">{user.roleProblem}</div>}
        <div className="gate-actions">
          <button className="gate-signout" onClick={recheck}>
            Try again
          </button>
          <button className="gate-signout" onClick={() => signOut(auth)}>
            Sign out
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
