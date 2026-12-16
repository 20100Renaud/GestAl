import {
  demoGetAll,
  demoGetById,
  demoCreate,
  demoUpdate,
  demoDelete,
  demoFind,
} from "./demoApi.js";

import { recalculateDemoPrestationAmount } from "./demoPrestationsService.js";

// --------------------------------------------------
// RELATIONS
// --------------------------------------------------

function enrichConsultation(consultation) {
  if (!consultation) return null;

  const animal = demoGetById("T_Animaux", consultation.ID_Animal);

  const proprietaireAnimal = animal
    ? demoGetById("T_Proprietaires", animal.ID_Proprietaire)
    : null;

  const prestation = demoGetById("T_Prestations", consultation.ID_Prestation);

  const proprietairePrestation = prestation
    ? demoGetById("T_Proprietaires", prestation.ID_Proprietaire)
    : null;

  const lieuPrestation = prestation
    ? demoGetById("T_Proprietaires", prestation.ID_Lieu)
    : null;

  const deplacementPrestation = prestation
    ? demoGetById("T_Deplacements", prestation.ID_Deplacement)
    : null;

  const tarif = demoGetById("T_Tarifs", consultation.ID_Tarif);

  const associations = demoFind(
    "T_Consultation_Zonages",
    (association) =>
      String(association.ID_Consultation) ===
      String(consultation.ID_Consultation),
  );

  const zonages = associations
    .map((association) => {
      const zonage = demoGetById("T_Zonages", association.ID_Zonage);

      return zonage
        ? {
            ...association,
            Zonage: zonage,
          }
        : null;
    })
    .filter(Boolean);

  return {
    ...consultation,

    Prestation_Consultation: prestation
      ? {
          ...prestation,
          Proprietaire_Prestation: proprietairePrestation,
          Lieu_Prestation: lieuPrestation,
          Deplacement_Prestation: deplacementPrestation,
        }
      : null,

    Animal_Consultation: animal
      ? {
          ...animal,
          Proprietaire_Animal: proprietaireAnimal,
        }
      : null,

    Tarif_Consultation: tarif,

    Zonages_Consultation: zonages,
  };
}

// --------------------------------------------------
// GET
// --------------------------------------------------

export function getDemoConsultations() {
  return demoGetAll("T_Consultations")
    .map(enrichConsultation)
    .sort((a, b) => {
      const dateA = a.Prestation_Consultation?.Date_Prestation;

      const dateB = b.Prestation_Consultation?.Date_Prestation;

      return new Date(dateB || 0) - new Date(dateA || 0);
    });
}

export function getDemoConsultation(id) {
  const consultation = demoGetById("T_Consultations", id);

  if (!consultation) {
    throw new Error("Consultation non trouvée");
  }

  return enrichConsultation(consultation);
}

// --------------------------------------------------
// VALIDATION
// --------------------------------------------------

function validateConsultation(data, existing = null) {
  const finalData = {
    ...existing,
    ...data,
  };

  if (
    typeof finalData.ID_Prestation !== "string" ||
    !finalData.ID_Prestation.trim() ||
    typeof finalData.ID_Animal !== "string" ||
    !finalData.ID_Animal.trim() ||
    typeof finalData.ID_Tarif !== "string" ||
    !finalData.ID_Tarif.trim() ||
    typeof finalData.Motif_Consultation !== "string" ||
    !finalData.Motif_Consultation.trim() ||
    typeof finalData.Description_Consultation !== "string" ||
    !finalData.Description_Consultation.trim()
  ) {
    throw new Error(
      "Prestation, Animal, Tarif, Motif et Description sont requis",
    );
  }

  const prestation = demoGetById("T_Prestations", finalData.ID_Prestation);

  if (!prestation) {
    throw new Error("Prestation non trouvée");
  }

  const animal = demoGetById("T_Animaux", finalData.ID_Animal);

  if (!animal) {
    throw new Error("Animal non trouvé");
  }

  const tarif = demoGetById("T_Tarifs", finalData.ID_Tarif);

  if (!tarif) {
    throw new Error("Tarif non trouvé");
  }

  if (String(animal.ID_Proprietaire) !== String(prestation.ID_Proprietaire)) {
    throw new Error(
      "L'animal ne peut pas être associé à cette prestation car il n'appartient pas au propriétaire sélectionné",
    );
  }

  const quantite =
    finalData.Quantite_Consultation === undefined ||
    finalData.Quantite_Consultation === ""
      ? 1
      : Number(finalData.Quantite_Consultation);

  if (!Number.isFinite(quantite) || quantite < 1) {
    throw new Error("Quantité invalide");
  }

  return {
    ...finalData,
    Quantite_Consultation: quantite,
    Motif_Consultation: finalData.Motif_Consultation.trim(),
    Description_Consultation: finalData.Description_Consultation.trim(),

    Preconisation_Consultation:
      typeof finalData.Preconisation_Consultation === "string" &&
      finalData.Preconisation_Consultation.trim()
        ? finalData.Preconisation_Consultation.trim()
        : null,

    Commentaire_Consultation:
      typeof finalData.Commentaire_Consultation === "string" &&
      finalData.Commentaire_Consultation.trim()
        ? finalData.Commentaire_Consultation.trim()
        : null,
  };
}

// --------------------------------------------------
// CREATE
// --------------------------------------------------

export function createDemoConsultation(data) {
  const validatedData = validateConsultation(data);

  const consultation = demoCreate("T_Consultations", validatedData);

  recalculateDemoPrestationAmount(consultation.ID_Prestation);

  return enrichConsultation(consultation);
}

// --------------------------------------------------
// UPDATE
// --------------------------------------------------

export function updateDemoConsultation(id, data) {
  const existing = demoGetById("T_Consultations", id);

  if (!existing) {
    throw new Error("Consultation non trouvée");
  }

  // Validation des identifiants fournis
  for (const field of ["ID_Prestation", "ID_Animal", "ID_Tarif"]) {
    if (
      data[field] !== undefined &&
      (typeof data[field] !== "string" || !data[field].trim())
    ) {
      throw new Error(
        field === "ID_Prestation"
          ? "Prestation non valide"
          : field === "ID_Animal"
            ? "Animal non valide"
            : "Tarif non valide",
      );
    }
  }

  // Validation des champs texte fournis
  for (const field of ["Motif_Consultation", "Description_Consultation"]) {
    if (
      data[field] !== undefined &&
      (typeof data[field] !== "string" || !data[field].trim())
    ) {
      throw new Error(
        field === "Motif_Consultation"
          ? "Motif non valide"
          : "Description non valide",
      );
    }
  }

  // Validation de la date d'édition
  let dateEdition;

  if (data.Date_Edition_Consultation !== undefined) {
    if (
      data.Date_Edition_Consultation === null ||
      data.Date_Edition_Consultation === ""
    ) {
      dateEdition = null;
    } else {
      dateEdition = new Date(data.Date_Edition_Consultation);

      if (Number.isNaN(dateEdition.getTime())) {
        throw new Error("Date d'édition invalide");
      }
    }
  }

  const validatedData = validateConsultation(
    {
      ...data,
      ...(dateEdition !== undefined
        ? { Date_Edition_Consultation: dateEdition }
        : {}),
    },
    existing,
  );

  const oldPrestationId = existing.ID_Prestation;

  const newPrestationId = validatedData.ID_Prestation;

  const consultation = demoUpdate("T_Consultations", id, validatedData);

  if (String(oldPrestationId) !== String(newPrestationId)) {
    recalculateDemoPrestationAmount(oldPrestationId);
  }

  recalculateDemoPrestationAmount(newPrestationId);

  return enrichConsultation(consultation);
}

// --------------------------------------------------
// DELETE
// --------------------------------------------------

export function deleteDemoConsultation(id) {
  const consultation = demoGetById("T_Consultations", id);

  if (!consultation) {
    throw new Error("Consultation non trouvée");
  }

  const prestationId = consultation.ID_Prestation;

  // Suppression des associations de zonages
  const associations = demoFind(
    "T_Consultation_Zonages",
    (association) => String(association.ID_Consultation) === String(id),
  );

  associations.forEach((association) => {
    demoDelete("T_Consultation_Zonages", association.ID_Consultation_Zonage);
  });

  // Suppression de la consultation
  demoDelete("T_Consultations", id);

  // Recalcul de la prestation
  recalculateDemoPrestationAmount(prestationId);

  return null;
}
