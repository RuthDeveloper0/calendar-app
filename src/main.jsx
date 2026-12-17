import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// TODO 1: צרי את src/app/eventsApi.js ואת src/app/store.js (חלק א')
// TODO 2: עטפי את <App /> ב-Provider

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
