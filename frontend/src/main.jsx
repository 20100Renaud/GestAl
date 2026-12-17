import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { PageTitleProvider } from "./context/PageTitleContext";

import { IS_DEMO } from "./config.js";
import { initializeDatabase, DEMO_DATABASE } from "./demo/demoSeed.js";

import "./style.css";

if (IS_DEMO) {
  initializeDatabase(DEMO_DATABASE);
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename="/GestAl">
      <AuthProvider>
        <PageTitleProvider>
          <App />
        </PageTitleProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
