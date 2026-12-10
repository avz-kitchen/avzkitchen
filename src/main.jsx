
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Inter Tight is self-hosted (no request to Google Fonts).
import "@fontsource/inter-tight/200.css";
import "@fontsource/inter-tight/300.css";
import "@fontsource/inter-tight/400.css";
import "@fontsource/inter-tight/500.css";
import "@fontsource/inter-tight/600.css";
// Base styles load first so component styles can build on them.
import "./styles/base.css";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
