import {
  demoGetAll,
  demoGetById,
  demoCreate,
  demoUpdate,
  demoDelete,
} from "./demoApi.js";

function parseDate(value, fieldName, { nullable = false } = {}) {
  if (value === undefined) return undefined;

  if (value === null || value === "") {
    if (nullable) return null;
    throw new Error(`${fieldName} invalide.`);
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    throw new Error(`${fieldName} invalide.`);
  }

  return date.toISOString();
}

function parseAmount(value) {
  if (value === undefined || value === "") return 0;

  const amount = Number(value);

  if (!Number.isFinite(amount) || amount < 0) {
    throw new Error("Montant invalide.");
  }

  return amount;
}

function validatePaymentTypes(data) {
  const fields = [
    "E_Reporting_Paiement",
    "E_Facture_Paiement",
    "E_Other_Paiement",
  ];

  for (const field of fields) {
    if (data[field] !== undefined && typeof data[field] !== "boolean") {
      throw new Error(`${field} doit être un booléen.`);
    }
  }

  const result = {
    E_Reporting_Paiement: data.E_Reporting_Paiement === true,
    E_Facture_Paiement: data.E_Facture_Paiement === true,
    E_Other_Paiement: data.E_Other_Paiement === true,
  };

  if (Object.values(result).filter(Boolean).length > 1) {
    throw new Error("Un seul type de paiement peut être sélectionné.");
  }

  return result;
}

function validateEncaissement({
  dateEncaissement,
  montant,
  moyenPaiement,
  hasType,
}) {
  if (!dateEncaissement) return;

  if (!(montant > 0)) {
    throw new Error(
      "Un montant supérieur à zéro est nécessaire pour encaisser.",
    );
  }

  if (!moyenPaiement) {
    throw new Error("Un moyen de paiement est nécessaire pour encaisser.");
  }

  if (!hasType) {
    throw new Error("Un type de paiement est nécessaire pour encaisser.");
  }
}

function getOwnedPrestation(id, currentUserId) {
  const prestation = demoGetById("T_Prestations", id);

  if (!prestation) {
    throw new Error("Prestation non trouvée.");
  }

  if (currentUserId !== undefined) {
    const proprietaire = demoGetById(
      "T_Proprietaires",
      prestation.ID_Proprietaire,
    );

    if (!proprietaire || proprietaire.ID_User !== currentUserId) {
      throw new Error("Prestation non trouvée.");
    }
  }

  return prestation;
}

function enrichPaiement(paiement) {
  if (!paiement) return null;

  const prestation = demoGetById("T_Prestations", paiement.ID_Prestation);

  if (!prestation) {
    return { ...paiement, Prestation_Paiement: null };
  }

  const proprietaire = demoGetById(
    "T_Proprietaires",
    prestation.ID_Proprietaire,
  );

  const lieu = demoGetById("T_Proprietaires", prestation.ID_Lieu);

  const deplacement = demoGetById("T_Deplacements", prestation.ID_Deplacement);

  const consultations = demoGetAll("T_Consultations")
    .filter(
      (consultation) => consultation.ID_Prestation === prestation.ID_Prestation,
    )
    .map((consultation) => {
      const tarif = demoGetById("T_Tarifs", consultation.ID_Tarif);

      const animal = demoGetById("T_Animaux", consultation.ID_Animal);

      const proprietaireAnimal = animal
        ? demoGetById("T_Proprietaires", animal.ID_Proprietaire)
        : null;

      return {
        ...consultation,
        Tarif_Consultation: tarif,
        Animal_Consultation: animal
          ? {
              ...animal,
              Proprietaire_Animal: proprietaireAnimal,
            }
          : null,
      };
    });

  return {
    ...paiement,
    Prestation_Paiement: {
      ...prestation,
      Proprietaire_Prestation: proprietaire,
      Lieu_Prestation: lieu,
      Deplacement_Prestation: deplacement,
      Consultations_Prestation: consultations,
    },
  };
}

export function getDemoPaiements(currentUserId) {
  return demoGetAll("T_Paiements")
    .filter((paiement) => {
      try {
        getOwnedPrestation(paiement.ID_Prestation, currentUserId);
        return true;
      } catch {
        return false;
      }
    })
    .sort(
      (a, b) => new Date(b.Date_Paiement || 0) - new Date(a.Date_Paiement || 0),
    )
    .map(enrichPaiement);
}

export function getDemoPaiement(id, currentUserId) {
  const paiement = demoGetById("T_Paiements", id);

  if (!paiement) {
    throw new Error("Paiement non trouvé.");
  }

  getOwnedPrestation(paiement.ID_Prestation, currentUserId);

  return enrichPaiement(paiement);
}

export function createDemoPaiement(data, currentUserId) {
  if (typeof data.ID_Prestation !== "string" || !data.ID_Prestation.trim()) {
    throw new Error("ID_Prestation est obligatoire.");
  }

  getOwnedPrestation(data.ID_Prestation, currentUserId);

  const montant = parseAmount(data.Montant_Paiement);
  const paymentTypes = validatePaymentTypes(data);

  const encaissementDate = parseDate(
    data.Date_Encaissement,
    "Date_Encaissement",
    { nullable: true },
  );

  const declarationDate = parseDate(data.Date_Declaration, "Date_Declaration", {
    nullable: true,
  });

  const hasMoyen =
    typeof data.Moyen_Paiement === "string" &&
    data.Moyen_Paiement.trim() !== "";

  const hasType = Object.values(paymentTypes).some(Boolean);

  validateEncaissement({
    dateEncaissement: encaissementDate,
    montant,
    moyenPaiement: hasMoyen,
    hasType,
  });

  if (declarationDate && !encaissementDate) {
    throw new Error("Un paiement doit être encaissé avant d'être déclaré.");
  }

  const paiement = demoCreate("T_Paiements", {
    ID_Prestation: data.ID_Prestation.trim(),
    Montant_Paiement: montant,
    Moyen_Paiement: hasMoyen ? data.Moyen_Paiement.trim() : null,
    ...paymentTypes,
    Date_Encaissement: encaissementDate,
    Date_Declaration: declarationDate,
    Date_Paiement: new Date().toISOString(),
  });

  return enrichPaiement(paiement);
}

export function updateDemoPaiement(id, body, currentUserId) {
  const existing = demoGetById("T_Paiements", id);

  if (!existing) {
    throw new Error("Paiement non trouvé.");
  }

  getOwnedPrestation(existing.ID_Prestation, currentUserId);

  const prestationId = body.ID_Prestation ?? existing.ID_Prestation;

  getOwnedPrestation(prestationId, currentUserId);

  const montant =
    body.Montant_Paiement !== undefined
      ? parseAmount(body.Montant_Paiement)
      : Number(existing.Montant_Paiement);

  const moyenPaiement =
    body.Moyen_Paiement !== undefined
      ? body.Moyen_Paiement
      : existing.Moyen_Paiement;

  if (
    moyenPaiement !== null &&
    moyenPaiement !== undefined &&
    typeof moyenPaiement !== "string"
  ) {
    throw new Error("Moyen de paiement invalide.");
  }

  const paymentTypes = validatePaymentTypes({
    E_Reporting_Paiement:
      body.E_Reporting_Paiement ?? existing.E_Reporting_Paiement,
    E_Facture_Paiement: body.E_Facture_Paiement ?? existing.E_Facture_Paiement,
    E_Other_Paiement: body.E_Other_Paiement ?? existing.E_Other_Paiement,
  });

  const hasType = Object.values(paymentTypes).some(Boolean);
  const hasMoyen =
    typeof moyenPaiement === "string" && moyenPaiement.trim() !== "";

  const encaissementDate =
    body.Date_Encaissement !== undefined
      ? parseDate(body.Date_Encaissement, "Date_Encaissement", {
          nullable: true,
        })
      : existing.Date_Encaissement;

  const declarationDate =
    body.Date_Declaration !== undefined
      ? parseDate(body.Date_Declaration, "Date_Declaration", {
          nullable: true,
        })
      : existing.Date_Declaration;

  if (existing.Date_Declaration) {
    const forbiddenChanges = [];

    if (prestationId !== existing.ID_Prestation)
      forbiddenChanges.push("Prestation");
    if (montant !== Number(existing.Montant_Paiement))
      forbiddenChanges.push("Montant");

    if (
      (hasMoyen ? moyenPaiement.trim() : null) !==
      (existing.Moyen_Paiement || null)
    ) {
      forbiddenChanges.push("Moyen de paiement");
    }

    if (
      paymentTypes.E_Reporting_Paiement !== existing.E_Reporting_Paiement ||
      paymentTypes.E_Facture_Paiement !== existing.E_Facture_Paiement ||
      paymentTypes.E_Other_Paiement !== existing.E_Other_Paiement
    ) {
      forbiddenChanges.push("Type de paiement");
    }

    if (
      !declarationDate ||
      new Date(declarationDate).getTime() !==
        new Date(existing.Date_Declaration).getTime()
    ) {
      forbiddenChanges.push("Date de déclaration");
    }

    if (forbiddenChanges.length) {
      throw new Error(
        "Ce paiement est déjà déclaré. Seules la date de réception et la date d'encaissement peuvent être modifiées.",
      );
    }

    if (!encaissementDate) {
      throw new Error(
        "Impossible de supprimer la date d'encaissement d'un paiement déjà déclaré.",
      );
    }
  }

  validateEncaissement({
    dateEncaissement: encaissementDate,
    montant,
    moyenPaiement: hasMoyen,
    hasType,
  });

  if (declarationDate && !encaissementDate) {
    throw new Error("Un paiement doit être encaissé avant d'être déclaré.");
  }

  const changes = {};

  if (body.ID_Prestation !== undefined) {
    changes.ID_Prestation = prestationId;
  }

  if (body.Montant_Paiement !== undefined) {
    changes.Montant_Paiement = montant;
  }

  if (body.Moyen_Paiement !== undefined) {
    changes.Moyen_Paiement = hasMoyen ? moyenPaiement.trim() : null;
  }

  for (const field of Object.keys(paymentTypes)) {
    if (body[field] !== undefined) {
      changes[field] = paymentTypes[field];
    }
  }

  if (body.Date_Encaissement !== undefined) {
    changes.Date_Encaissement = encaissementDate;
  }

  if (body.Date_Declaration !== undefined) {
    changes.Date_Declaration = declarationDate;
  }

  if (body.Date_Paiement !== undefined) {
    changes.Date_Paiement = parseDate(body.Date_Paiement, "Date_Paiement");
  }

  if (Object.keys(changes).length === 0) {
    return enrichPaiement(existing);
  }

  return enrichPaiement(demoUpdate("T_Paiements", id, changes));
}

export function deleteDemoPaiement(id, currentUserId) {
  const paiement = demoGetById("T_Paiements", id);

  if (!paiement) {
    throw new Error("Paiement non trouvé.");
  }

  getOwnedPrestation(paiement.ID_Prestation, currentUserId);

  demoDelete("T_Paiements", id);

  return null;
}

export function declarerDemoPaiementsGroupe(data, currentUserId) {
  const { ids, type, dateDeclaration } = data;

  if (
    !Array.isArray(ids) ||
    ids.length === 0 ||
    ids.some((id) => typeof id !== "string" || !id.trim())
  ) {
    throw new Error("La liste des paiements est invalide.");
  }

  const uniqueIds = [...new Set(ids)];

  if (uniqueIds.length !== ids.length) {
    throw new Error("La liste contient des paiements en double.");
  }

  if (!["reporting", "facturing"].includes(type)) {
    throw new Error("Le type de déclaration est invalide.");
  }

  const parsedDate = parseDate(dateDeclaration, "Date_Declaration");

  const eligibleField =
    type === "reporting" ? "E_Reporting_Paiement" : "E_Facture_Paiement";

  const paiements = uniqueIds.map((id) => {
    const paiement = demoGetById("T_Paiements", id);

    if (!paiement) {
      throw new Error("Certains paiements ne sont plus éligibles.");
    }

    getOwnedPrestation(paiement.ID_Prestation, currentUserId);

    if (
      !paiement.Date_Encaissement ||
      paiement.Date_Declaration ||
      paiement[eligibleField] !== true
    ) {
      throw new Error(
        "Certains paiements ne sont plus éligibles à la déclaration.",
      );
    }

    return paiement;
  });

  paiements.forEach((paiement) => {
    demoUpdate("T_Paiements", paiement.ID_Paiement, {
      Date_Declaration: parsedDate,
    });
  });

  return {
    message: "Déclaration groupée effectuée avec succès.",
    count: uniqueIds.length,
    dateDeclaration: parsedDate,
  };
}
