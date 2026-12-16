import { IS_DEMO } from "../config.js";

import {
  demoLogin,
  demoLogout,
  getDemoUser,
  isDemoAuthenticated,
} from "../demo/demoAuth.js";

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

async function handleResponse(response) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }

  return data;
}

const API_URL = import.meta.env.VITE_API_URL;

// --------------------------------------------------
// LOGIN
// --------------------------------------------------

export async function login(email, password) {
  if (IS_DEMO) {
    demoLogin(email, password);

    return { success: true };
  }

  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  return handleResponse(response);
}

// --------------------------------------------------
// GET CURRENT USER
// --------------------------------------------------

export async function getCurrentUser() {
  if (IS_DEMO) {
    if (!isDemoAuthenticated()) {
      return {
        user: null,
        expiresAt: null,
      };
    }

    return {
      user: getDemoUser(),
      expiresAt: null,
    };
  }

  const response = await fetch(`${API_URL}/auth/me`, {
    credentials: "include",
  });

  if (response.status === 401) {
    return {
      user: null,
      expiresAt: null,
    };
  }

  return handleResponse(response);
}

// --------------------------------------------------
// LOGOUT
// --------------------------------------------------

export async function logout() {
  if (IS_DEMO) {
    demoLogout();

    return { success: true };
  }

  const response = await fetch(`${API_URL}/auth/logout`, {
    method: "POST",
    credentials: "include",
  });

  return handleResponse(response);
}
