import { IS_DEMO } from "../config.js";

import {
  getDemoAnimaux,
  getDemoAnimal,
  createDemoAnimal,
  updateDemoAnimal,
  deleteDemoAnimal,
} from "../demo/demoAnimaux.js";

import { getDemoUser, isDemoAuthenticated } from "../demo/demoAuth.js";

const API_URL = import.meta.env.VITE_API_URL;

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

  const user = getDemoUser();

  if (!user) {
    throw new Error("Utilisateur DEMO introuvable.");
  }

  return user.ID_User;
}

export async function getAnimaux() {
  if (IS_DEMO) {
    return getDemoAnimaux(getCurrentDemoUserId());
  }

  const response = await fetch(`${API_URL}/animaux`, {
    credentials: "include",
  });

  return handleResponse(response);
}

export async function getAnimal(id) {
  if (IS_DEMO) {
    return getDemoAnimal(id, getCurrentDemoUserId());
  }

  const response = await fetch(`${API_URL}/animaux/${id}`, {
    credentials: "include",
  });

  return handleResponse(response);
}

export async function createAnimal(animal) {
  if (IS_DEMO) {
    return createDemoAnimal(animal, getCurrentDemoUserId());
  }

  const response = await fetch(`${API_URL}/animaux`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(animal),
  });

  return handleResponse(response);
}

export async function updateAnimal(id, animal) {
  if (IS_DEMO) {
    return updateDemoAnimal(id, animal, getCurrentDemoUserId());
  }

  const response = await fetch(`${API_URL}/animaux/${id}`, {
    method: "PUT",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(animal),
  });

  return handleResponse(response);
}

export async function deleteAnimal(id) {
  if (IS_DEMO) {
    return deleteDemoAnimal(id, getCurrentDemoUserId());
  }

  const response = await fetch(`${API_URL}/animaux/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  if (!response.ok) {
    return handleResponse(response);
  }

  return null;
}
