import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./style.css";
import "./i18n"; // 👈 Import here!

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
