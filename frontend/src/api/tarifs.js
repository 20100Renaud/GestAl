import { IS_DEMO } from "../config.js";

import {
  getDemoTarifs,
  getDemoTarif,
  createDemoTarif,
  updateDemoTarif,
  deleteDemoTarif,
  copyDemoTarifs,
} from "../demo/demoTarifs.js";

const API_URL = import.meta.env.VITE_API_URL;

async function handleResponse(response) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }

  return data;
}

// GET ALL
export async function getTarifs() {
  if (IS_DEMO) {
    return getDemoTarifs();
  }

  const response = await fetch(`${API_URL}/tarifs`, {
    credentials: "include",
  });

  const data = await handleResponse(response);

  return data.tarifs;
}

// GET BY ID
export async function getTarif(id) {
  if (IS_DEMO) {
    return getDemoTarif(id);
  }

  const response = await fetch(`${API_URL}/tarifs/${id}`, {
    credentials: "include",
  });

  return handleResponse(response);
}

// CREATE
export async function createTarif(tarif) {
  if (IS_DEMO) {
    return createDemoTarif(tarif);
  }

  const response = await fetch(`${API_URL}/tarifs`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(tarif),
  });

  return handleResponse(response);
}

// UPDATE
export async function updateTarif(id, tarif) {
  if (IS_DEMO) {
    return updateDemoTarif(id, tarif);
  }

  const response = await fetch(`${API_URL}/tarifs/${id}`, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(tarif),
  });

  return handleResponse(response);
}

// DELETE
export async function deleteTarif(id) {
  if (IS_DEMO) {
    return deleteDemoTarif(id);
  }

  const response = await fetch(`${API_URL}/tarifs/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  if (!response.ok) {
    return handleResponse(response);
  }

  return null;
}

// COPY
export async function copyTarifs(sourceYear, targetYear, tarifIds) {
  if (IS_DEMO) {
    return copyDemoTarifs(sourceYear, targetYear, tarifIds);
  }

  const response = await fetch(`${API_URL}/tarifs/copy`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      sourceYear: Number(sourceYear),
      targetYear: Number(targetYear),
      tarifIds,
    }),
  });

  return handleResponse(response);
}
