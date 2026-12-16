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

function getOwnedDeplacement(id) {
  const userId = getCurrentUserId();

  const deplacement = getById("T_Deplacements", id, "ID_Deplacement");

  if (!deplacement || deplacement.ID_User !== userId) {
    throw new Error("Deplacement not found");
  }

  return deplacement;
}

function getPrestationsCount(id) {
  return getAll("T_Prestations").filter(
    (p) => String(p.ID_Deplacement) === String(id),
  ).length;
}

function getDemoDeplacementWithCount(deplacement) {
  return {
    ...deplacement,
    Montant_Deplacement: Number(deplacement.Montant_Deplacement),
    _count: {
      Prestations_Deplacement: getPrestationsCount(deplacement.ID_Deplacement),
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

export function getDemoDeplacements() {
  const userId = getCurrentUserId();

  return getAll("T_Deplacements")
    .filter((d) => d.ID_User === userId)
    .map(getDemoDeplacementWithCount)
    .sort(
      (a, b) =>
        b.Annee_Deplacement - a.Annee_Deplacement ||
        a.Denomination_Deplacement.localeCompare(b.Denomination_Deplacement),
    );
}

// --------------------------------------------------
// GET BY ID
// --------------------------------------------------

export function getDemoDeplacement(id) {
  const deplacement = getOwnedDeplacement(id);

  return getDemoDeplacementWithCount(deplacement);
}

// --------------------------------------------------
// CREATE
// --------------------------------------------------

export function createDemoDeplacement(data) {
  const userId = getCurrentUserId();

  const annee =
    data.Annee_Deplacement === undefined || data.Annee_Deplacement === ""
      ? new Date().getFullYear()
      : validateYear(data.Annee_Deplacement);

  const created = insert("T_Deplacements", {
    ID_User: userId,
    Annee_Deplacement: annee,
    Denomination_Deplacement: validateDenomination(
      data.Denomination_Deplacement,
    ),
    Montant_Deplacement: validateAmount(data.Montant_Deplacement),
  });

  return getDemoDeplacementWithCount(created);
}

// --------------------------------------------------
// UPDATE
// --------------------------------------------------

export function updateDemoDeplacement(id, data) {
  const existing = getOwnedDeplacement(id);

  if (
    data.Annee_Deplacement === undefined ||
    data.Annee_Deplacement === null ||
    String(data.Annee_Deplacement).trim() === ""
  ) {
    throw new Error("Year and denomination are required");
  }

  const annee = validateYear(data.Annee_Deplacement);

  const denomination = validateDenomination(data.Denomination_Deplacement);

  const montant = validateAmount(data.Montant_Deplacement);

  const isAssociated = getPrestationsCount(id) > 0;

  const yearChanged = annee !== existing.Annee_Deplacement;

  const amountChanged = montant !== Number(existing.Montant_Deplacement);

  if (isAssociated && (yearChanged || amountChanged)) {
    throw new Error(
      "Impossible de modifier l'année ou le montant de ce déplacement car il est associé à une ou plusieurs prestations.",
    );
  }

  const updated = update("T_Deplacements", id, {
    Annee_Deplacement: isAssociated ? existing.Annee_Deplacement : annee,

    Denomination_Deplacement: denomination,

    Montant_Deplacement: isAssociated ? existing.Montant_Deplacement : montant,
  });

  return getDemoDeplacementWithCount(updated);
}

// --------------------------------------------------
// DELETE
// --------------------------------------------------

export function deleteDemoDeplacement(id) {
  getOwnedDeplacement(id);

  const count = getPrestationsCount(id);

  if (count > 0) {
    throw new Error(
      "Impossible de supprimer ce déplacement car il est utilisé par une ou plusieurs prestations",
    );
  }

  remove("T_Deplacements", id);

  return null;
}

// --------------------------------------------------
// COPY
// --------------------------------------------------

export function copyDemoDeplacements(sourceYear, targetYear, deplacementIds) {
  const userId = getCurrentUserId();

  const source = validateYear(sourceYear);
  const target = validateYear(targetYear);

  if (source === target) {
    throw new Error(
      "Les années source et destination doivent être différentes",
    );
  }

  if (
    !Array.isArray(deplacementIds) ||
    deplacementIds.length === 0 ||
    !deplacementIds.every((id) => typeof id === "string" && id.trim()) ||
    new Set(deplacementIds).size !== deplacementIds.length
  ) {
    throw new Error("Veuillez sélectionner au moins un déplacement valide");
  }

  const sourceDeplacements = getAll("T_Deplacements").filter(
    (d) =>
      d.ID_User === userId &&
      d.Annee_Deplacement === source &&
      deplacementIds.includes(d.ID_Deplacement),
  );

  if (sourceDeplacements.length !== deplacementIds.length) {
    throw new Error(
      "Un ou plusieurs déplacements sélectionnés sont introuvables",
    );
  }

  const existingTarget = getAll("T_Deplacements").some(
    (d) => d.ID_User === userId && d.Annee_Deplacement === target,
  );

  if (existingTarget) {
    throw new Error("Des déplacements existent déjà pour cette année");
  }

  const created = sourceDeplacements.map((deplacement) =>
    insert("T_Deplacements", {
      ID_User: userId,
      Annee_Deplacement: target,
      Denomination_Deplacement: deplacement.Denomination_Deplacement,
      Montant_Deplacement: deplacement.Montant_Deplacement,
    }),
  );

  return {
    message: `${created.length} déplacement(s) copié(s) avec succès`,
    count: created.length,
    targetYear: target,
  };
}
