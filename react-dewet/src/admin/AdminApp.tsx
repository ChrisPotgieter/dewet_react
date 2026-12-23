// Entry point for the admin CMS, served at /#admin (see App.tsx).
// Setup (first admin user, Firestore rules) is documented in the README.

import RequireAdmin from "./RequireAdmin";
import AdminPanel from "./AdminPanel";

export default function AdminApp() {
  return (
    <RequireAdmin>
      <AdminPanel />
    </RequireAdmin>
  );
}
