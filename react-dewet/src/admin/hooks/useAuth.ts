// Listens to Firebase Auth state and cross-checks users/{uid} in Firestore for `role: "admin"`.
// Only users with that role pass <RequireAdmin>.

import { useCallback, useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { onAuthStateChanged, type User } from "firebase/auth";
import { auth, db } from "../firebase";

export type AuthUser = {
  uid: string;
  email: string | null;
  displayName: string | null;
  role: "admin" | "user" | null;
  /** Why the user isn't an admin, shown on the access-denied screen. */
  roleProblem: string | null;
};

export type AuthState = {
  user: AuthUser | null;
  loading: boolean;
  isAdmin: boolean;
  /** Re-reads the role, e.g. after fixing the user doc in the Firebase console. */
  recheck: () => void;
};

const MAX_ATTEMPTS = 3;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchRole(uid: string): Promise<Pick<AuthUser, "role" | "roleProblem">> {
  let lastError: unknown;
  // Retry: right after start-up Firestore can briefly report the client as offline.
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const userDoc = await getDoc(doc(db, "users", uid));
      if (!userDoc.exists()) {
        return { role: "user", roleProblem: `No document found at users/${uid}.` };
      }
      const role = userDoc.data().role;
      if (role === "admin") return { role: "admin", roleProblem: null };
      return {
        role: "user",
        roleProblem: `users/${uid} has role ${JSON.stringify(role ?? null)} instead of "admin".`,
      };
    } catch (error) {
      lastError = error;
      if (attempt < MAX_ATTEMPTS) await wait(attempt * 1000);
    }
  }
  console.error("Could not read the user's role:", lastError);
  const message = lastError instanceof Error ? lastError.message : String(lastError);
  return { role: "user", roleProblem: `Could not read users/${uid}: ${message}` };
}

export function useAuth(): AuthState {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const loadUser = useCallback(async (firebaseUser: User | null) => {
    if (firebaseUser) {
      await firebaseUser.getIdToken();
      setUser({
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        displayName: firebaseUser.displayName,
        ...(await fetchRole(firebaseUser.uid)),
      });
    } else {
      setUser(null);
    }
    setLoading(false);
  }, []);

  useEffect(() => onAuthStateChanged(auth, loadUser), [loadUser]);

  const recheck = useCallback(() => {
    setLoading(true);
    void loadUser(auth.currentUser);
  }, [loadUser]);

  return { user, loading, isAdmin: user?.role === "admin", recheck };
}
