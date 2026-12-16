import { IS_DEMO } from "../config.js";

import {
  getDemoPrestations,
  getDemoPrestation,
  createDemoPrestation,
  updateDemoPrestation,
  deleteDemoPrestation,
} from "../demo/demoPrestations.js";

const API_URL = import.meta.env.VITE_API_URL;

async function handleResponse(response) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }

  return data;
}

export async function getPrestations() {
  if (IS_DEMO) return getDemoPrestations();

  const response = await fetch(`${API_URL}/prestations`, {
    credentials: "include",
  });

  return handleResponse(response);
}

export async function getPrestation(id) {
  if (IS_DEMO) return getDemoPrestation(id);

  const response = await fetch(`${API_URL}/prestations/${id}`, {
    credentials: "include",
  });

  return handleResponse(response);
}

export async function createPrestation(data) {
  if (IS_DEMO) return createDemoPrestation(data);

  const response = await fetch(`${API_URL}/prestations`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return handleResponse(response);
}

export async function updatePrestation(id, data) {
  if (IS_DEMO) return updateDemoPrestation(id, data);

  const response = await fetch(`${API_URL}/prestations/${id}`, {
    method: "PUT",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return handleResponse(response);
}

export async function deletePrestation(id) {
  if (IS_DEMO) return deleteDemoPrestation(id);

  const response = await fetch(`${API_URL}/prestations/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  return handleResponse(response);
}
