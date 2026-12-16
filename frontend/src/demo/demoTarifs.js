import { getAll, getById, insert, update, remove } from "./demoSeed.js";

import { getDemoUser } from "./demoAuth.js";

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

function getCurrentUserId() {
  const user = getDemoUser();

  if (!user?.ID_User) {
    throw new Error("Utilisateur DEMO introuvable.");
  }

  return user.ID_User;
}

function getOwnedTarif(id) {
  const userId = getCurrentUserId();

  const tarif = getById("T_Tarifs", id, "ID_Tarif");

  if (!tarif || tarif.ID_User !== userId) {
    throw new Error("Tarif not found");
  }

  return tarif;
}

function getConsultationsCount(id) {
  return getAll("T_Consultations").filter(
    (c) => String(c.ID_Tarif) === String(id),
  ).length;
}

function getDemoTarifWithCount(tarif) {
  return {
    ...tarif,
    Montant_Tarif: Number(tarif.Montant_Tarif),
    _count: {
      Consultations_Tarif: getConsultationsCount(tarif.ID_Tarif),
    },
  };
}

function validateYear(year) {
  const value = Number(year);

  if (!Number.isInteger(value) || value < 2000 || value > 2100) {
    throw new Error("Année invalide");
  }

  return value;
}

function validateAmount(amount) {
  const value = amount === undefined || amount === "" ? 0 : Number(amount);

  if (!Number.isFinite(value) || value < 0) {
    throw new Error("Invalid amount");
  }

  return value;
}

function validateDenomination(value) {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error("Year and denomination are required");
  }

  return value.trim();
}

// --------------------------------------------------
// GET ALL
// --------------------------------------------------

export function getDemoTarifs() {
  const userId = getCurrentUserId();

  return getAll("T_Tarifs")
    .filter((t) => t.ID_User === userId)
    .map(getDemoTarifWithCount)
    .sort(
      (a, b) =>
        b.Annee_Tarif - a.Annee_Tarif ||
        a.Denomination_Tarif.localeCompare(b.Denomination_Tarif),
    );
}

// --------------------------------------------------
// GET BY ID
// --------------------------------------------------

export function getDemoTarif(id) {
  return getOwnedTarif(id);
}

// --------------------------------------------------
// CREATE
// --------------------------------------------------

export function createDemoTarif(data) {
  const userId = getCurrentUserId();

  if (
    data.Annee_Tarif === undefined ||
    data.Annee_Tarif === null ||
    String(data.Annee_Tarif).trim() === ""
  ) {
    throw new Error("Year and denomination are required");
  }

  return insert("T_Tarifs", {
    ID_User: userId,
    Annee_Tarif: validateYear(data.Annee_Tarif),
    Denomination_Tarif: validateDenomination(data.Denomination_Tarif),
    Montant_Tarif: validateAmount(data.Montant_Tarif),
  });
}

// --------------------------------------------------
// UPDATE
// --------------------------------------------------

export function updateDemoTarif(id, data) {
  const existing = getOwnedTarif(id);

  if (
    data.Annee_Tarif === undefined ||
    data.Annee_Tarif === null ||
    String(data.Annee_Tarif).trim() === ""
  ) {
    throw new Error("Year and denomination are required");
  }

  const annee = validateYear(data.Annee_Tarif);

  const denomination = validateDenomination(data.Denomination_Tarif);

  const montant = validateAmount(data.Montant_Tarif);

  const count = getConsultationsCount(id);
  const isAssociated = count > 0;

  const yearChanged = annee !== existing.Annee_Tarif;

  const amountChanged = montant !== Number(existing.Montant_Tarif);

  if (isAssociated && (yearChanged || amountChanged)) {
    throw new Error(
      "Impossible de modifier l'année ou le montant de ce tarif car il est associé à une ou plusieurs consultations.",
    );
  }

  return update("T_Tarifs", id, {
    Annee_Tarif: isAssociated ? existing.Annee_Tarif : annee,

    Denomination_Tarif: denomination,

    Montant_Tarif: isAssociated ? existing.Montant_Tarif : montant,
  });
}

// --------------------------------------------------
// DELETE
// --------------------------------------------------

export function deleteDemoTarif(id) {
  getOwnedTarif(id);

  const count = getConsultationsCount(id);

  if (count > 0) {
    throw new Error(
      "Impossible de supprimer ce tarif car il est utilisé par une ou plusieurs consultations",
    );
  }

  remove("T_Tarifs", id);

  return null;
}

// --------------------------------------------------
// COPY
// --------------------------------------------------

export function copyDemoTarifs(sourceYear, targetYear, tarifIds) {
  const userId = getCurrentUserId();

  const source = validateYear(sourceYear);
  const target = validateYear(targetYear);

  if (source === target) {
    throw new Error("Les années doivent être différentes");
  }

  if (
    !Array.isArray(tarifIds) ||
    tarifIds.length === 0 ||
    !tarifIds.every((id) => typeof id === "string" && id.trim()) ||
    new Set(tarifIds).size !== tarifIds.length
  ) {
    throw new Error("Sélection de tarifs invalide");
  }

  const sourceTarifs = getAll("T_Tarifs").filter(
    (t) =>
      t.ID_User === userId &&
      t.Annee_Tarif === source &&
      tarifIds.includes(t.ID_Tarif),
  );

  if (sourceTarifs.length !== tarifIds.length) {
    throw new Error("Un ou plusieurs tarifs sélectionnés sont invalides");
  }

  const existingTarget = getAll("T_Tarifs").some(
    (t) => t.ID_User === userId && t.Annee_Tarif === target,
  );

  if (existingTarget) {
    throw new Error("Des tarifs existent déjà pour cette année");
  }

  sourceTarifs.forEach((tarif) => {
    insert("T_Tarifs", {
      ID_User: userId,
      Annee_Tarif: target,
      Denomination_Tarif: tarif.Denomination_Tarif,
      Montant_Tarif: tarif.Montant_Tarif,
    });
  });

  return {
    message: `${sourceTarifs.length} tarif(s) copié(s) avec succès`,
    count: sourceTarifs.length,
    targetYear: target,
  };
}
