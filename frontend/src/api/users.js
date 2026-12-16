import { IS_DEMO } from "../config.js";

import {
  getDemoUsers,
  getDemoUser,
  createDemoUser,
  updateDemoUser,
  deleteDemoUser,
  getDemoMyProfile,
  updateDemoMyProfile,
} from "../demo/demoUsers.js";

import {
  getDemoUser as getAuthenticatedDemoUser,
  isDemoAuthenticated,
} from "../demo/demoAuth.js";

const API_URL = import.meta.env.VITE_API_URL;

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

function getCurrentDemoUserId() {
  if (!isDemoAuthenticated()) {
    throw new Error("Utilisateur DEMO non authentifié.");
  }

  const user = getAuthenticatedDemoUser();

  if (!user?.ID_User) {
    throw new Error("Utilisateur DEMO introuvable.");
  }

  return user.ID_User;
}

// --------------------------------------------------
// GET ALL USERS
// --------------------------------------------------

export async function getUsers() {
  if (IS_DEMO) {
    getCurrentDemoUserId();

    return {
      users: getDemoUsers(),
    };
  }

  const response = await fetch(`${API_URL}/users`, {
    credentials: "include",
  });

  return handleResponse(response);
}

// --------------------------------------------------
// GET USER BY ID
// --------------------------------------------------

export async function getUser(id) {
  if (IS_DEMO) {
    getCurrentDemoUserId();
    return getDemoUser(id);
  }

  const response = await fetch(`${API_URL}/users/${encodeURIComponent(id)}`, {
    credentials: "include",
  });

  return handleResponse(response);
}

// --------------------------------------------------
// CREATE USER
// --------------------------------------------------

export async function createUser(userData) {
  if (IS_DEMO) {
    getCurrentDemoUserId();
    return createDemoUser(userData);
  }

  const response = await fetch(`${API_URL}/users`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  return handleResponse(response);
}

// --------------------------------------------------
// UPDATE USER
// --------------------------------------------------

export async function updateUser(id, userData) {
  if (IS_DEMO) {
    getCurrentDemoUserId();
    return updateDemoUser(id, userData);
  }

  const response = await fetch(`${API_URL}/users/${encodeURIComponent(id)}`, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  return handleResponse(response);
}

// --------------------------------------------------
// DELETE USER
// --------------------------------------------------

export async function deleteUser(id) {
  if (IS_DEMO) {
    return deleteDemoUser(id, getCurrentDemoUserId());
  }

  const response = await fetch(`${API_URL}/users/${encodeURIComponent(id)}`, {
    method: "DELETE",
    credentials: "include",
  });

  return handleResponse(response);
}

// --------------------------------------------------
// GET MY PROFILE
// --------------------------------------------------

export async function getMyProfile() {
  if (IS_DEMO) {
    return getDemoMyProfile(getCurrentDemoUserId());
  }

  const response = await fetch(`${API_URL}/auth/profile`, {
    credentials: "include",
  });

  return handleResponse(response);
}

// --------------------------------------------------
// UPDATE MY PROFILE
// --------------------------------------------------

export async function updateMyProfile(profileData) {
  if (IS_DEMO) {
    return updateDemoMyProfile(getCurrentDemoUserId(), profileData);
  }

  const response = await fetch(`${API_URL}/auth/profile`, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(profileData),
  });

  return handleResponse(response);
}
