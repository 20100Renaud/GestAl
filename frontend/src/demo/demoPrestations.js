import { recalculateDemoPrestationAmount } from "./demoPrestationsService.js";
import { getDemoUser, isDemoAuthenticated } from "./demoAuth.js";
import {
  demoGetAll,
  demoGetById,
  demoCreate,
  demoUpdate,
  demoDelete,
  demoFind,
} from "./demoApi.js";

// --------------------------------------------------
// AUTHENTIFICATION ET PROPRIÉTÉ
// --------------------------------------------------

function getCurrentUserId() {
  if (!isDemoAuthenticated()) {
    throw new Error("Utilisateur DEMO non authentifié.");
  }

  const user = getDemoUser();

  if (!user?.ID_User) {
    throw new Error("Utilisateur DEMO introuvable.");
  }

  return user.ID_User;
}

function getOwnedProprietaire(id, userId) {
  const proprietaire = demoGetById("T_Proprietaires", id);

  if (!proprietaire || String(proprietaire.ID_User) !== String(userId)) {
    throw new Error("Propriétaire non trouvé.");
  }

  return proprietaire;
}

function getOwnedDeplacement(id, userId) {
  const deplacement = demoGetById("T_Deplacements", id);

  if (!deplacement || String(deplacement.ID_User) !== String(userId)) {
    throw new Error("Déplacement non trouvé.");
  }

  return deplacement;
}

function getOwnedPrestation(id, userId) {
  const prestation = demoGetById("T_Prestations", id);

  if (!prestation) {
    throw new Error("Prestation non trouvée.");
  }

  getOwnedProprietaire(prestation.ID_Proprietaire, userId);
  getOwnedProprietaire(prestation.ID_Lieu, userId);
  getOwnedDeplacement(prestation.ID_Deplacement, userId);

  return prestation;
}

// --------------------------------------------------
// RELATIONS
// --------------------------------------------------

function enrichPrestation(prestation) {
  if (!prestation) return null;

  const proprietaire = demoGetById(
    "T_Proprietaires",
    prestation.ID_Proprietaire,
  );

  const lieu = demoGetById("T_Proprietaires", prestation.ID_Lieu);

  const deplacement = demoGetById("T_Deplacements", prestation.ID_Deplacement);

  const consultations = demoFind(
    "T_Consultations",
    (c) => c.ID_Prestation === prestation.ID_Prestation,
  ).map((consultation) => {
    const zonages = demoFind(
      "T_Consultation_Zonages",
      (cz) => cz.ID_Consultation === consultation.ID_Consultation,
    ).map((cz) => ({
      ...cz,
      Zonage: demoGetById("T_Zonages", cz.ID_Zonage),
    }));

    return {
      ...consultation,
      Animal_Consultation: demoGetById("T_Animaux", consultation.ID_Animal),
      Tarif_Consultation: demoGetById("T_Tarifs", consultation.ID_Tarif),
      Zonages_Consultation: zonages,
    };
  });

  const paiements = demoFind(
    "T_Paiements",
    (p) => p.ID_Prestation === prestation.ID_Prestation,
  );

  return {
    ...prestation,
    Proprietaire_Prestation: proprietaire,
    Lieu_Prestation: lieu,
    Deplacement_Prestation: deplacement,
    Consultations_Prestation: consultations,
    Paiements_Prestation: paiements,
  };
}

// --------------------------------------------------
// VALIDATION
// --------------------------------------------------

function validateRelations(data, userId) {
  const proprietaire = getOwnedProprietaire(data.ID_Proprietaire, userId);

  const lieu = getOwnedProprietaire(data.ID_Lieu, userId);

  const deplacement = getOwnedDeplacement(data.ID_Deplacement, userId);

  return {
    proprietaire,
    lieu,
    deplacement,
  };
}

function validateDate(value) {
  if (value === undefined) return undefined;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    throw new Error("Date de prestation invalide");
  }

  return date.toISOString();
}

// --------------------------------------------------
// GET
// --------------------------------------------------

export function getDemoPrestations() {
  const userId = getCurrentUserId();

  return demoGetAll("T_Prestations")
    .filter((prestation) => {
      try {
        getOwnedPrestation(prestation.ID_Prestation, userId);
        return true;
      } catch {
        return false;
      }
    })
    .sort((a, b) => new Date(b.Date_Prestation) - new Date(a.Date_Prestation))
    .map(enrichPrestation);
}

export function getDemoPrestation(id) {
  const userId = getCurrentUserId();

  const prestation = getOwnedPrestation(id, userId);

  return enrichPrestation(prestation);
}

// --------------------------------------------------
// CREATE
// --------------------------------------------------

export function createDemoPrestation(data) {
  const userId = getCurrentUserId();

  if (
    typeof data.ID_Proprietaire !== "string" ||
    !data.ID_Proprietaire.trim()
  ) {
    throw new Error("Propriétaire requis");
  }

  if (typeof data.ID_Lieu !== "string" || !data.ID_Lieu.trim()) {
    throw new Error("Lieu de prestation requis");
  }

  if (typeof data.ID_Deplacement !== "string" || !data.ID_Deplacement.trim()) {
    throw new Error("Déplacement requis");
  }

  const remise =
    data.Remise_Prestation === undefined || data.Remise_Prestation === ""
      ? 0
      : Number(data.Remise_Prestation);

  if (!Number.isFinite(remise) || remise < 0) {
    throw new Error("Remise invalide");
  }

  validateRelations(data, userId);

  const datePrestation = validateDate(data.Date_Prestation);

  const prestation = demoCreate("T_Prestations", {
    ...data,
    ...(datePrestation ? { Date_Prestation: datePrestation } : {}),
    Remise_Prestation: remise,
    Montant_Prestation: 0,
    Date_Prestation: datePrestation ?? new Date().toISOString(),
  });

  recalculateDemoPrestationAmount(prestation.ID_Prestation);

  return enrichPrestation(
    demoGetById("T_Prestations", prestation.ID_Prestation),
  );
}

// --------------------------------------------------
// UPDATE
// --------------------------------------------------

export function updateDemoPrestation(id, data) {
  const userId = getCurrentUserId();
  const existing = getOwnedPrestation(id, userId);

  if (!existing) {
    throw new Error("Prestation non trouvée");
  }

  const finalData = {
    ...existing,
    ...data,
  };

  validateRelations(finalData, userId);

  let remise;

  if (data.Remise_Prestation !== undefined) {
    remise = data.Remise_Prestation === "" ? 0 : Number(data.Remise_Prestation);

    if (!Number.isFinite(remise) || remise < 0) {
      throw new Error("Remise invalide");
    }
  }

  const datePrestation = validateDate(data.Date_Prestation);

  demoUpdate("T_Prestations", id, {
    ...data,
    ...(remise !== undefined ? { Remise_Prestation: remise } : {}),
    ...(datePrestation !== undefined
      ? { Date_Prestation: datePrestation }
      : {}),
  });

  recalculateDemoPrestationAmount(id);

  return enrichPrestation(demoGetById("T_Prestations", id));
}

// --------------------------------------------------
// DELETE
// --------------------------------------------------

export function deleteDemoPrestation(id) {
  const userId = getCurrentUserId();
  const prestation = getOwnedPrestation(id, userId);

  if (!prestation) {
    throw new Error("Prestation non trouvée");
  }

  const consultations = demoFind(
    "T_Consultations",
    (c) => String(c.ID_Prestation) === String(id),
  );

  const paiements = demoFind(
    "T_Paiements",
    (p) => String(p.ID_Prestation) === String(id),
  );

  // Supprimer les associations de zonages des consultations.
  consultations.forEach((consultation) => {
    const associations = demoFind(
      "T_Consultation_Zonages",
      (cz) =>
        String(cz.ID_Consultation) === String(consultation.ID_Consultation),
    );

    associations.forEach((association) => {
      demoDelete("T_Consultation_Zonages", association.ID_Consultation_Zonage);
    });

    demoDelete("T_Consultations", consultation.ID_Consultation);
  });

  // Supprimer les paiements associés.
  paiements.forEach((paiement) => {
    demoDelete("T_Paiements", paiement.ID_Paiement);
  });

  demoDelete("T_Prestations", id);

  return null;
}
