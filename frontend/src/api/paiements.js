import { IS_DEMO } from "../config.js";

import {
  getDemoPaiements,
  getDemoPaiement,
  createDemoPaiement,
  updateDemoPaiement,
  deleteDemoPaiement,
  declarerDemoPaiementsGroupe,
} from "../demo/demoPaiements.js";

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

export async function getPaiements() {
  if (IS_DEMO) {
    return getDemoPaiements(getCurrentDemoUserId());
  }

  const response = await fetch(`${API_URL}/paiements`, {
    method: "GET",
    credentials: "include",
  });

  return handleResponse(response);
}

export async function getPaiement(id) {
  if (IS_DEMO) {
    return getDemoPaiement(id, getCurrentDemoUserId());
  }

  const response = await fetch(`${API_URL}/paiements/${id}`, {
    method: "GET",
    credentials: "include",
  });

  return handleResponse(response);
}

export async function createPaiement(paiement) {
  if (IS_DEMO) {
    return createDemoPaiement(paiement, getCurrentDemoUserId());
  }

  const response = await fetch(`${API_URL}/paiements`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(paiement),
  });

  return handleResponse(response);
}

export async function updatePaiement(id, paiement) {
  if (IS_DEMO) {
    return updateDemoPaiement(id, paiement, getCurrentDemoUserId());
  }

  const response = await fetch(`${API_URL}/paiements/${id}`, {
    method: "PATCH",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(paiement),
  });

  return handleResponse(response);
}

export async function deletePaiement(id) {
  if (IS_DEMO) {
    return deleteDemoPaiement(id, getCurrentDemoUserId());
  }

  const response = await fetch(`${API_URL}/paiements/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  return handleResponse(response);
}

export async function declarerPaiementsGroupe(data) {
  if (IS_DEMO) {
    return declarerDemoPaiementsGroupe(data, getCurrentDemoUserId());
  }

  const response = await fetch(`${API_URL}/paiements/declaration-groupee`, {
    method: "PATCH",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return handleResponse(response);
}
