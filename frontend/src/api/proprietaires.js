import { IS_DEMO } from "../config.js";

import {
  getDemoProprietaires,
  getDemoProprietaire,
  createDemoProprietaire,
  updateDemoProprietaire,
  deleteDemoProprietaire,
} from "../demo/demoProprietaires.js";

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

// --------------------------------------------------
// GET ALL
// --------------------------------------------------

export async function getProprietaires() {
  if (IS_DEMO) {
    return getDemoProprietaires();
  }

  const response = await fetch(`${API_URL}/proprietaires`, {
    credentials: "include",
  });

  const data = await handleResponse(response);

  return data.proprietaires;
}

// --------------------------------------------------
// GET BY ID
// --------------------------------------------------

export async function getProprietaire(id) {
  if (IS_DEMO) {
    return getDemoProprietaire(id);
  }

  const response = await fetch(
    `${API_URL}/proprietaires/${encodeURIComponent(id)}`,
    {
      credentials: "include",
    },
  );

  return handleResponse(response);
}

// --------------------------------------------------
// CREATE
// --------------------------------------------------

export async function createProprietaire(proprietaireData) {
  if (IS_DEMO) {
    return createDemoProprietaire(proprietaireData);
  }

  const response = await fetch(`${API_URL}/proprietaires`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(proprietaireData),
  });

  return handleResponse(response);
}

// --------------------------------------------------
// UPDATE
// --------------------------------------------------

export async function updateProprietaire(id, proprietaireData) {
  if (IS_DEMO) {
    return updateDemoProprietaire(id, proprietaireData);
  }

  const response = await fetch(
    `${API_URL}/proprietaires/${encodeURIComponent(id)}`,
    {
      method: "PUT",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(proprietaireData),
    },
  );

  return handleResponse(response);
}

// --------------------------------------------------
// DELETE
// --------------------------------------------------

export async function deleteProprietaire(id) {
  if (IS_DEMO) {
    return deleteDemoProprietaire(id);
  }

  const response = await fetch(
    `${API_URL}/proprietaires/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      credentials: "include",
    },
  );

  if (!response.ok) {
    return handleResponse(response);
  }

  return null;
}
