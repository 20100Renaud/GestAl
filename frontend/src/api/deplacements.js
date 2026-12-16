import { IS_DEMO } from "../config.js";

import {
  getDemoDeplacements,
  getDemoDeplacement,
  createDemoDeplacement,
  updateDemoDeplacement,
  deleteDemoDeplacement,
  copyDemoDeplacements,
} from "../demo/demoDeplacements.js";

const API_URL = import.meta.env.VITE_API_URL;

// --------------------------------------------------
// RESPONSE HANDLER
// --------------------------------------------------

async function handleResponse(response) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }

  return data;
}

// --------------------------------------------------
// GET ALL
// --------------------------------------------------

export async function getDeplacements() {
  if (IS_DEMO) {
    return getDemoDeplacements();
  }

  const response = await fetch(`${API_URL}/deplacements`, {
    credentials: "include",
  });

  const data = await handleResponse(response);

  return data.deplacements;
}

// --------------------------------------------------
// GET BY ID
// --------------------------------------------------

export async function getDeplacement(id) {
  if (IS_DEMO) {
    return getDemoDeplacement(id);
  }

  const response = await fetch(`${API_URL}/deplacements/${id}`, {
    credentials: "include",
  });

  return handleResponse(response);
}

// --------------------------------------------------
// CREATE
// --------------------------------------------------

export async function createDeplacement(deplacement) {
  if (IS_DEMO) {
    return createDemoDeplacement(deplacement);
  }

  const response = await fetch(`${API_URL}/deplacements`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(deplacement),
  });

  return handleResponse(response);
}

// --------------------------------------------------
// UPDATE
// --------------------------------------------------

export async function updateDeplacement(id, deplacement) {
  if (IS_DEMO) {
    return updateDemoDeplacement(id, deplacement);
  }

  const response = await fetch(`${API_URL}/deplacements/${id}`, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(deplacement),
  });

  return handleResponse(response);
}

// --------------------------------------------------
// DELETE
// --------------------------------------------------

export async function deleteDeplacement(id) {
  if (IS_DEMO) {
    return deleteDemoDeplacement(id);
  }

  const response = await fetch(`${API_URL}/deplacements/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  return handleResponse(response);
}

// --------------------------------------------------
// COPY
// --------------------------------------------------

export async function copyDeplacements(sourceYear, targetYear, deplacementIds) {
  if (IS_DEMO) {
    return copyDemoDeplacements(sourceYear, targetYear, deplacementIds);
  }

  const response = await fetch(`${API_URL}/deplacements/copy`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      sourceYear: Number(sourceYear),
      targetYear: Number(targetYear),
      deplacementIds,
    }),
  });

  return handleResponse(response);
}
