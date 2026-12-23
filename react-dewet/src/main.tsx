import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/global.css";
import App from "./App.tsx";

// The admin used to live at /#admin; keep old bookmarks and links working.
const redirectLegacyAdminHash = () => {
  if (window.location.hash === "#admin") window.location.replace("/admin");
};
redirectLegacyAdminHash();
window.addEventListener("hashchange", redirectLegacyAdminHash);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
