import { IS_DEMO } from "../config.js";

import {
  getDemoZonages,
  getDemoZonage,
  createDemoZonage,
  updateDemoZonage,
  deleteDemoZonage,
} from "../demo/demoZonages.js";

const API_URL = import.meta.env.VITE_API_URL;

async function handleResponse(response) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }

  return data;
}

export async function getZonages() {
  if (IS_DEMO) return getDemoZonages();

  const response = await fetch(`${API_URL}/zonages`, {
    method: "GET",
    credentials: "include",
  });

  return handleResponse(response);
}

export async function getZonage(id) {
  if (IS_DEMO) return getDemoZonage(id);

  const response = await fetch(`${API_URL}/zonages/${id}`, {
    method: "GET",
    credentials: "include",
  });

  return handleResponse(response);
}

export async function createZonage(zonage) {
  if (IS_DEMO) return createDemoZonage(zonage);

  const response = await fetch(`${API_URL}/zonages`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(zonage),
  });

  return handleResponse(response);
}

export async function updateZonage(id, zonage) {
  if (IS_DEMO) return updateDemoZonage(id, zonage);

  const response = await fetch(`${API_URL}/zonages/${id}`, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(zonage),
  });

  return handleResponse(response);
}

export async function deleteZonage(id) {
  if (IS_DEMO) return deleteDemoZonage(id);

  const response = await fetch(`${API_URL}/zonages/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  if (!response.ok) {
    return handleResponse(response);
  }

  return null;
}
