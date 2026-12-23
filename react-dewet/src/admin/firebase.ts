// Admin-only Firebase services (kept out of the public bundle).

import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
import app, { db } from "../lib/firebase";

// Initialize Auth before any admin Firestore calls so `db` attaches the auth token listener.
export const auth = getAuth(app);
export const storage = getStorage(app);
export { db };
