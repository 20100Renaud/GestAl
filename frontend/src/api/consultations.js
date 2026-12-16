import { IS_DEMO } from "../config.js";

import {
  getDemoConsultations,
  getDemoConsultation,
  createDemoConsultation,
  updateDemoConsultation,
  deleteDemoConsultation,
} from "../demo/demoConsultations.js";

const API_URL = import.meta.env.VITE_API_URL;

async function handleResponse(response) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }

  return data;
}

// --------------------------------------------------
// GET
// --------------------------------------------------

export async function getConsultations() {
  if (IS_DEMO) return getDemoConsultations();

  const response = await fetch(`${API_URL}/consultations`, {
    credentials: "include",
  });

  return handleResponse(response);
}

export async function getConsultation(id) {
  if (IS_DEMO) return getDemoConsultation(id);

  const response = await fetch(`${API_URL}/consultations/${id}`, {
    credentials: "include",
  });

  return handleResponse(response);
}

// --------------------------------------------------
// CREATE
// --------------------------------------------------

export async function createConsultation(data) {
  if (IS_DEMO) return createDemoConsultation(data);

  const response = await fetch(`${API_URL}/consultations`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return handleResponse(response);
}

// --------------------------------------------------
// UPDATE
// --------------------------------------------------

export async function updateConsultation(id, data) {
  if (IS_DEMO) return updateDemoConsultation(id, data);

  const response = await fetch(`${API_URL}/consultations/${id}`, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return handleResponse(response);
}

// --------------------------------------------------
// DELETE
// --------------------------------------------------

export async function deleteConsultation(id) {
  if (IS_DEMO) return deleteDemoConsultation(id);

  const response = await fetch(`${API_URL}/consultations/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  return handleResponse(response);
}
