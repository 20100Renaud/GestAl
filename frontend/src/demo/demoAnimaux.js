import {
  demoGetAll,
  demoGetById,
  demoCreate,
  demoUpdate,
  demoDelete,
} from "./demoApi.js";

// --------------------------------------------------
// NORMALISATION
// --------------------------------------------------

function normalizeUpper(value) {
  return typeof value === "string" ? value.trim().toUpperCase() : "";
}

function normalizeCamel(value) {
  return typeof value === "string"
    ? value
        .trim()
        .toLowerCase()
        .replace(/(^|[\s-])(\p{L})/gu, (_, separator, letter) => {
          return separator + letter.toUpperCase();
        })
    : "";
}

// --------------------------------------------------
// VALIDATION
// --------------------------------------------------

function validateAnimalData(data, existing = null) {
  const finalData = {
    ...existing,
    ...data,
  };

  if (
    typeof finalData.ID_Proprietaire !== "string" ||
    !finalData.ID_Proprietaire.trim()
  ) {
    throw new Error("Propriétaire requis.");
  }

  for (const field of [
    "Nom_Animal",
    "Genre_Animal",
    "Date_Naissance_Animal",
    "Sexe_Animal",
  ]) {
    if (typeof finalData[field] !== "string" || !finalData[field].trim()) {
      throw new Error(`${field} est obligatoire.`);
    }
  }

  const dateNaissance = new Date(finalData.Date_Naissance_Animal);

  if (Number.isNaN(dateNaissance.getTime())) {
    throw new Error("Date de naissance invalide.");
  }

  for (const field of ["Race_Animal", "Memo_Animal"]) {
    if (
      finalData[field] !== undefined &&
      finalData[field] !== null &&
      typeof finalData[field] !== "string"
    ) {
      throw new Error(`${field} doit être une chaîne de caractères.`);
    }
  }

  return {
    ID_Proprietaire: finalData.ID_Proprietaire.trim(),
    Nom_Animal: normalizeUpper(finalData.Nom_Animal),
    Genre_Animal: normalizeCamel(finalData.Genre_Animal),
    Race_Animal:
      typeof finalData.Race_Animal === "string" && finalData.Race_Animal.trim()
        ? normalizeCamel(finalData.Race_Animal)
        : null,
    Date_Naissance_Animal: dateNaissance.toISOString(),
    Memo_Animal:
      typeof finalData.Memo_Animal === "string" && finalData.Memo_Animal.trim()
        ? finalData.Memo_Animal.trim()
        : null,
    Sexe_Animal: finalData.Sexe_Animal.trim(),
  };
}

// --------------------------------------------------
// PROPRIÉTAIRES
// --------------------------------------------------

function getOwnedProprietaire(id, currentUserId) {
  const proprietaire = demoGetById("T_Proprietaires", id);

  if (!proprietaire) {
    throw new Error("Propriétaire introuvable.");
  }

  if (
    currentUserId !== undefined &&
    String(proprietaire.ID_User) !== String(currentUserId)
  ) {
    throw new Error("Propriétaire introuvable.");
  }

  return proprietaire;
}

// --------------------------------------------------
// ENRICHISSEMENT
// --------------------------------------------------

function enrichAnimal(animal) {
  if (!animal) return null;

  const proprietaire = demoGetById("T_Proprietaires", animal.ID_Proprietaire);

  return {
    ...animal,
    Proprietaire_Animal: proprietaire,
  };
}

// --------------------------------------------------
// LECTURE
// --------------------------------------------------

export function getDemoAnimaux(currentUserId) {
  return demoGetAll("T_Animaux")
    .filter((animal) => {
      try {
        getOwnedProprietaire(animal.ID_Proprietaire, currentUserId);
        return true;
      } catch {
        return false;
      }
    })
    .sort((a, b) => a.Nom_Animal.localeCompare(b.Nom_Animal, "fr"))
    .map(enrichAnimal);
}

export function getDemoAnimal(id, currentUserId) {
  const animal = demoGetById("T_Animaux", id);

  if (!animal) {
    throw new Error("Animal introuvable.");
  }

  getOwnedProprietaire(animal.ID_Proprietaire, currentUserId);

  return enrichAnimal(animal);
}

// --------------------------------------------------
// CRÉATION
// --------------------------------------------------

export function createDemoAnimal(data, currentUserId) {
  const validatedData = validateAnimalData(data);

  getOwnedProprietaire(validatedData.ID_Proprietaire, currentUserId);

  const animal = demoCreate("T_Animaux", validatedData);

  return enrichAnimal(animal);
}

// --------------------------------------------------
// MODIFICATION
// --------------------------------------------------

export function updateDemoAnimal(id, data, currentUserId) {
  const existing = demoGetById("T_Animaux", id);

  if (!existing) {
    throw new Error("Animal introuvable.");
  }

  getOwnedProprietaire(existing.ID_Proprietaire, currentUserId);

  const validatedData = validateAnimalData(data, existing);

  getOwnedProprietaire(validatedData.ID_Proprietaire, currentUserId);

  const animal = demoUpdate("T_Animaux", id, validatedData);

  return enrichAnimal(animal);
}

// --------------------------------------------------
// SUPPRESSION
// --------------------------------------------------

export function deleteDemoAnimal(id, currentUserId) {
  const animal = demoGetById("T_Animaux", id);

  if (!animal) {
    throw new Error("Animal introuvable.");
  }

  getOwnedProprietaire(animal.ID_Proprietaire, currentUserId);

  const hasConsultations = demoGetAll("T_Consultations").some(
    (consultation) => String(consultation.ID_Animal) === String(id),
  );

  if (hasConsultations) {
    throw new Error(
      "Impossible de supprimer cet animal : des consultations lui sont associées.",
    );
  }

  demoDelete("T_Animaux", id);

  return null;
}
