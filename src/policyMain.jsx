import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/base.css";
import "./styles/sections.css";
import "./styles/effects.css";
import "./styles/mobilePolish.css";
import PolicyApp from "./PolicyApp";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PolicyApp />
  </StrictMode>
);
