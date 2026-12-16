import {
  demoGetById,
  demoCreate,
  demoUpdate,
  demoDelete,
  demoFind,
} from "./demoApi.js";

// --------------------------------------------------
// RELATIONS
// --------------------------------------------------

function enrichConsultationZonage(association) {
  if (!association) return null;

  const zonage = demoGetById("T_Zonages", association.ID_Zonage);

  return {
    ...association,
    Zonage: zonage,
  };
}

// --------------------------------------------------
// GET
// --------------------------------------------------

export function getDemoConsultationZonages(consultationId) {
  const consultation = demoGetById("T_Consultations", consultationId);

  if (!consultation) {
    throw new Error("Consultation non trouvée");
  }

  return demoFind(
    "T_Consultation_Zonages",
    (association) =>
      String(association.ID_Consultation) === String(consultationId),
  )
    .map(enrichConsultationZonage)
    .filter((association) => association.Zonage)
    .sort((a, b) =>
      String(a.Zonage.Nom_Zonage ?? "").localeCompare(
        String(b.Zonage.Nom_Zonage ?? ""),
      ),
    );
}

// --------------------------------------------------
// CREATE
// --------------------------------------------------

export function createDemoConsultationZonage(consultationId, data) {
  if (typeof data.ID_Zonage !== "string" || !data.ID_Zonage.trim()) {
    throw new Error("ID_Zonage is required");
  }

  const consultation = demoGetById("T_Consultations", consultationId);

  if (!consultation) {
    throw new Error("Consultation not found");
  }

  const zonage = demoGetById("T_Zonages", data.ID_Zonage);

  if (!zonage) {
    throw new Error("Zonage not found");
  }

  const existing = demoFind(
    "T_Consultation_Zonages",
    (association) =>
      String(association.ID_Consultation) === String(consultationId) &&
      String(association.ID_Zonage) === String(data.ID_Zonage),
  );

  if (existing.length > 0) {
    throw new Error("Zonage already assigned to this consultation");
  }

  const association = demoCreate("T_Consultation_Zonages", {
    ID_Consultation: consultationId,
    ID_Zonage: data.ID_Zonage,
    Commentaire_Zonage:
      typeof data.Commentaire_Zonage === "string" &&
      data.Commentaire_Zonage.trim()
        ? data.Commentaire_Zonage.trim()
        : null,
  });

  return enrichConsultationZonage(association);
}

// --------------------------------------------------
// UPDATE
// --------------------------------------------------

export function updateDemoConsultationZonage(consultationId, zonageId, data) {
  const existing = demoFind(
    "T_Consultation_Zonages",
    (association) =>
      String(association.ID_Consultation) === String(consultationId) &&
      String(association.ID_Zonage) === String(zonageId),
  )[0];

  if (!existing) {
    throw new Error("Consultation zonage not found");
  }

  const association = demoUpdate(
    "T_Consultation_Zonages",
    existing.ID_Consultation_Zonage,
    {
      Commentaire_Zonage:
        typeof data.Commentaire_Zonage === "string" &&
        data.Commentaire_Zonage.trim()
          ? data.Commentaire_Zonage.trim()
          : null,
    },
  );

  return enrichConsultationZonage(association);
}

// --------------------------------------------------
// DELETE
// --------------------------------------------------

export function deleteDemoConsultationZonage(consultationId, zonageId) {
  const existing = demoFind(
    "T_Consultation_Zonages",
    (association) =>
      String(association.ID_Consultation) === String(consultationId) &&
      String(association.ID_Zonage) === String(zonageId),
  )[0];

  if (!existing) {
    throw new Error("Consultation zonage not found");
  }

  demoDelete("T_Consultation_Zonages", existing.ID_Consultation_Zonage);

  return null;
}
