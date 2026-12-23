// Firebase app + Firestore, shared by the public site and the admin CMS.
// Auth and Storage are only needed by the admin, so they live in src/admin/firebase.ts
// to keep them out of the public bundle.
//
// NOTE: Do NOT enable persistentMultipleTabManager() here — the public site does not load
// firebase/auth, so if a public tab holds the multi-tab primary lease, Firestore proxies
// /admin requests through that unauthenticated tab without an auth token.
//
// Web API keys are not secrets — access is enforced by firestore.rules.

import { getApp, getApps, initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCgZrUATipPaFwcLEQCuohJTNyc73OSNwM",
  authDomain: "dewet-portfolio.firebaseapp.com",
  projectId: "dewet-portfolio",
  storageBucket: "dewet-portfolio.firebasestorage.app",
  messagingSenderId: "566240940810",
  appId: "1:566240940810:web:088ad8afdca96dc715e0f3",
};

// Reuse the existing app if this module is re-run (e.g. by a dev-server hot reload).
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const db = getFirestore(app);

export default app;
