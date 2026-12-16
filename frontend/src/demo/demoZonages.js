import {
  demoGetAll,
  demoGetById,
  demoCreate,
  demoUpdate,
  demoDelete,
  demoFind,
} from "./demoApi.js";

// --------------------------------------------------
// GET
// --------------------------------------------------

export function getDemoZonages() {
  return demoGetAll("T_Zonages")
    .map((zonage) => {
      const associations = demoFind(
        "T_Consultation_Zonages",
        (association) =>
          String(association.ID_Zonage) === String(zonage.ID_Zonage),
      );

      return {
        ...zonage,
        nombreAssociations: associations.length,
      };
    })
    .sort((a, b) => {
      const techniqueComparison = String(
        a.Technique_Zonage ?? "",
      ).localeCompare(String(b.Technique_Zonage ?? ""));

      if (techniqueComparison !== 0) return techniqueComparison;

      return String(a.Nom_Zonage ?? "").localeCompare(
        String(b.Nom_Zonage ?? ""),
      );
    });
}

export function getDemoZonage(id) {
  const zonage = demoGetById("T_Zonages", id);

  if (!zonage) {
    throw new Error("Zonage non trouvé");
  }

  return zonage;
}

// --------------------------------------------------
// VALIDATION
// --------------------------------------------------

function validateZonage(data) {
  if (typeof data.Nom_Zonage !== "string" || !data.Nom_Zonage.trim()) {
    throw new Error("Nom de zonage est manquant");
  }

  if (
    typeof data.Technique_Zonage !== "string" ||
    !data.Technique_Zonage.trim()
  ) {
    throw new Error("Technique est manquante");
  }

  return {
    Nom_Zonage: data.Nom_Zonage.trim(),
    Position_Zonage:
      typeof data.Position_Zonage === "string"
        ? data.Position_Zonage.trim()
        : "",
    Orientation_Zonage:
      typeof data.Orientation_Zonage === "string"
        ? data.Orientation_Zonage.trim()
        : "",
    Technique_Zonage: data.Technique_Zonage.trim(),
  };
}

// --------------------------------------------------
// DUPLICATE CHECK
// --------------------------------------------------

function checkDuplicate(data, excludeId = null) {
  const duplicate = demoFind(
    "T_Zonages",
    (zonage) =>
      String(zonage.ID_Zonage) !== String(excludeId) &&
      String(zonage.Nom_Zonage ?? "").trim() === data.Nom_Zonage &&
      String(zonage.Position_Zonage ?? "").trim() === data.Position_Zonage &&
      String(zonage.Orientation_Zonage ?? "").trim() ===
        data.Orientation_Zonage &&
      String(zonage.Technique_Zonage ?? "").trim() === data.Technique_Zonage,
  );

  if (duplicate.length > 0) {
    throw new Error(
      "Un zonage identique existe déjà avec le même nom, la même position, la même orientation et la même technique.",
    );
  }
}

// --------------------------------------------------
// CREATE
// --------------------------------------------------

export function createDemoZonage(data) {
  const validatedData = validateZonage(data);

  checkDuplicate(validatedData);

  return demoCreate("T_Zonages", validatedData);
}

// --------------------------------------------------
// UPDATE
// --------------------------------------------------

export function updateDemoZonage(id, data) {
  const existing = demoGetById("T_Zonages", id);

  if (!existing) {
    throw new Error("Zonage non trouvé");
  }

  const validatedData = validateZonage(data);

  checkDuplicate(validatedData, id);

  return demoUpdate("T_Zonages", id, validatedData);
}

// --------------------------------------------------
// DELETE
// --------------------------------------------------

export function deleteDemoZonage(id) {
  const existing = demoGetById("T_Zonages", id);

  if (!existing) {
    throw new Error("Zonage non trouvé");
  }

  const associations = demoFind(
    "T_Consultation_Zonages",
    (association) => String(association.ID_Zonage) === String(id),
  );

  if (associations.length > 0) {
    throw new Error(
      "Impossible de supprimer ce zonage car il est utilisé dans une ou plusieurs consultations.",
    );
  }

  demoDelete("T_Zonages", id);

  return null;
}
