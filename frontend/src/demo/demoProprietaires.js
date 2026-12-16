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

function getOwnedProprietaire(id) {
  const userId = getCurrentUserId();

  const proprietaire = getById("T_Proprietaires", id, "ID_Proprietaire");

  if (!proprietaire || proprietaire.ID_User !== userId) {
    throw new Error("Propriétaire introuvable.");
  }

  return proprietaire;
}

// --------------------------------------------------
// VALIDATION
// --------------------------------------------------

function validateProprietaireData(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new Error("Données du propriétaire invalides.");
  }

  const requiredFields = [
    "nom",
    "prenom",
    "email",
    "adresse",
    "ville",
    "cp",
    "tel",
  ];

  for (const field of requiredFields) {
    if (typeof body[field] !== "string" || body[field].trim().length === 0) {
      throw new Error(`${field} est obligatoire.`);
    }
  }

  const email = body.email.trim();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Adresse email invalide.");
  }

  for (const field of [
    "civilite",
    "raisonSociale",
    "etablissement",
    "commentaire",
  ]) {
    if (
      body[field] !== undefined &&
      body[field] !== null &&
      typeof body[field] !== "string"
    ) {
      throw new Error(`${field} doit être une chaîne de caractères.`);
    }
  }
}

// --------------------------------------------------
// NORMALIZATION
// --------------------------------------------------

function normalizeNom(value) {
  return value.trim().toUpperCase();
}

function normalizePrenom(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(
      /(^|[\s-])(\p{L})/gu,
      (_, separator, letter) => separator + letter.toUpperCase(),
    );
}

function normalizeData(body) {
  validateProprietaireData(body);

  return {
    Raison_sociale:
      typeof body.raisonSociale === "string" && body.raisonSociale.trim()
        ? body.raisonSociale.trim()
        : "Particulier",

    Etablissement:
      typeof body.etablissement === "string"
        ? body.etablissement.trim() || null
        : null,

    Civilite_Proprietaire:
      typeof body.civilite === "string" ? body.civilite.trim() || null : null,

    Nom_Proprietaire: normalizeNom(body.nom),

    Prenom_Proprietaire: normalizePrenom(body.prenom),

    Email_Proprietaire: body.email.trim().toLowerCase(),

    Adresse_Proprietaire: body.adresse.trim(),

    Ville_Proprietaire: body.ville.trim(),

    CP_Proprietaire: body.cp.trim(),

    Tel_Proprietaire: body.tel.trim(),

    Commentaire_Proprietaire:
      typeof body.commentaire === "string"
        ? body.commentaire.trim() || null
        : null,
  };
}

// --------------------------------------------------
// GET ALL
// --------------------------------------------------

export function getDemoProprietaires() {
  const userId = getCurrentUserId();

  return getAll("T_Proprietaires")
    .filter((p) => p.ID_User === userId)
    .sort(
      (a, b) =>
        a.Nom_Proprietaire.localeCompare(b.Nom_Proprietaire) ||
        a.Prenom_Proprietaire.localeCompare(b.Prenom_Proprietaire),
    );
}

// --------------------------------------------------
// GET BY ID
// --------------------------------------------------

export function getDemoProprietaire(id) {
  return getOwnedProprietaire(id);
}

// --------------------------------------------------
// CREATE
// --------------------------------------------------

export function createDemoProprietaire(data) {
  const userId = getCurrentUserId();

  const normalizedData = normalizeData(data);

  return insert("T_Proprietaires", {
    ID_User: userId,
    Date_User: new Date().toISOString(),
    ...normalizedData,
  });
}

// --------------------------------------------------
// UPDATE
// --------------------------------------------------

export function updateDemoProprietaire(id, data) {
  getOwnedProprietaire(id);

  const normalizedData = normalizeData(data);

  return update("T_Proprietaires", id, normalizedData);
}

// --------------------------------------------------
// DELETE
// --------------------------------------------------

export function deleteDemoProprietaire(id) {
  getOwnedProprietaire(id);

  const prestationsProprietaire = getAll("T_Prestations").filter(
    (p) => String(p.ID_Proprietaire) === String(id),
  ).length;

  const prestationsLieu = getAll("T_Prestations").filter(
    (p) => String(p.ID_Lieu) === String(id),
  ).length;

  if (prestationsProprietaire > 0 || prestationsLieu > 0) {
    throw new Error(
      "Impossible de supprimer ce propriétaire : des prestations lui sont encore associées.",
    );
  }

  // Suppression en cascade des consultations et zonages.

  const animaux = getAll("T_Animaux").filter(
    (a) => String(a.ID_Proprietaire) === String(id),
  );

  animaux.forEach((animal) => {
    const consultations = getAll("T_Consultations").filter(
      (c) => String(c.ID_Animal) === String(animal.ID_Animal),
    );

    consultations.forEach((consultation) => {
      getAll("T_Consultation_Zonages")
        .filter(
          (z) =>
            String(z.ID_Consultation) === String(consultation.ID_Consultation),
        )
        .forEach((z) => {
          remove("T_Consultation_Zonages", z.ID_Consultation_Zonage);
        });

      remove("T_Consultations", consultation.ID_Consultation);
    });

    remove("T_Animaux", animal.ID_Animal);
  });

  remove("T_Proprietaires", id);

  return null;
}
