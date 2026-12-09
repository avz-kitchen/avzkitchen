
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Base styles load first so component styles can build on them.
import "./styles/base.css";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
