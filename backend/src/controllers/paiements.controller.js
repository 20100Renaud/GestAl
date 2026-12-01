import prisma from "../lib/prisma.js";

const paiementInclude = {
  Prestation_Paiement: {
    include: {
      Proprietaire_Prestation: true,
      Lieu_Prestation: true,
      Deplacement_Prestation: true,
      Consultations_Prestation: {
        include: {
          Tarif_Consultation: true,
          Animal_Consultation: {
            include: {
              Proprietaire_Animal: true,
            },
          },
        },
      },
    },
  },
};

function paiementOwnerWhere(userId) {
  return {
    Prestation_Paiement: {
      is: {
        Proprietaire_Prestation: {
          is: {
            ID_User: userId,
          },
        },
      },
    },
  };
}

function parseDate(value, fieldName, { nullable = false } = {}) {
  if (value === undefined) {
    return undefined;
  }

  if (value === null || value === "") {
    if (nullable) {
      return null;
    }

    return {
      error: `${fieldName} is invalid`,
    };
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return {
      error: `${fieldName} is invalid`,
    };
  }

  return date;
}

function validatePaymentTypes(body) {
  const { E_Reporting_Paiement, E_Facture_Paiement, E_Other_Paiement } = body;

  const checkboxFields = [
    ["E_Reporting_Paiement", E_Reporting_Paiement],
    ["E_Facture_Paiement", E_Facture_Paiement],
    ["E_Other_Paiement", E_Other_Paiement],
  ];

  for (const [field, value] of checkboxFields) {
    if (value !== undefined && typeof value !== "boolean") {
      return {
        error: `${field} must be a boolean`,
      };
    }
  }

  const eReporting = E_Reporting_Paiement === true;
  const eFacture = E_Facture_Paiement === true;
  const eOther = E_Other_Paiement === true;

  const selectedCount = Number(eReporting) + Number(eFacture) + Number(eOther);

  if (selectedCount > 1) {
    return {
      error: "Only one payment type can be selected",
    };
  }

  return {
    eReporting,
    eFacture,
    eOther,
  };
}

function parseAmount(value) {
  if (value === undefined || value === "") {
    return 0;
  }

  const amount = Number(value);

  if (!Number.isFinite(amount) || amount < 0) {
    return null;
  }

  return amount;
}

function validateEncaissement({
  dateEncaissement,
  montant,
  moyenPaiement,
  hasType,
}) {
  if (!dateEncaissement) {
    return null;
  }

  if (!(montant > 0)) {
    return "Un montant supérieur à zéro est nécessaire pour encaisser.";
  }

  if (!moyenPaiement) {
    return "Un moyen de paiement est nécessaire pour encaisser.";
  }

  if (!hasType) {
    return "Un type de paiement est nécessaire pour encaisser.";
  }

  return null;
}

export async function getPaiements(req, res) {
  try {
    const paiements = await prisma.t_Paiements.findMany({
      where: paiementOwnerWhere(req.user.userId),
      orderBy: {
        Date_Paiement: "desc",
      },
      include: paiementInclude,
    });

    return res.json(paiements);
  } catch (error) {
    console.error("Get paiements error:", error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

export async function getPaiement(req, res) {
  try {
    const { id } = req.params;

    const paiement = await prisma.t_Paiements.findFirst({
      where: {
        ID_Paiement: id,
        ...paiementOwnerWhere(req.user.userId),
      },
      include: paiementInclude,
    });

    if (!paiement) {
      return res.status(404).json({
        error: "Paiement not found",
      });
    }

    return res.json(paiement);
  } catch (error) {
    console.error("Get paiement error:", error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

export async function createPaiement(req, res) {
  try {
    const {
      ID_Prestation,
      Date_Encaissement,
      Date_Declaration,
      Montant_Paiement,
      Moyen_Paiement,
    } = req.body;

    if (typeof ID_Prestation !== "string" || !ID_Prestation.trim()) {
      return res.status(400).json({
        error: "ID_Prestation is required",
      });
    }

    const prestation = await prisma.t_Prestations.findFirst({
      where: {
        ID_Prestation,
        Proprietaire_Prestation: {
          is: {
            ID_User: req.user.userId,
          },
        },
      },
    });

    if (!prestation) {
      return res.status(404).json({
        error: "Prestation not found",
      });
    }

    const paymentTypes = validatePaymentTypes(req.body);

    if (paymentTypes.error) {
      return res.status(400).json({
        error: paymentTypes.error,
      });
    }

    const montant = parseAmount(Montant_Paiement);

    if (montant === null) {
      return res.status(400).json({
        error: "Montant invalide",
      });
    }

    const hasMoyen =
      typeof Moyen_Paiement === "string" && Moyen_Paiement.trim() !== "";

    const hasType =
      paymentTypes.eReporting || paymentTypes.eFacture || paymentTypes.eOther;

    const encaissementDate = parseDate(Date_Encaissement, "Date_Encaissement", {
      nullable: true,
    });

    if (encaissementDate?.error) {
      return res.status(400).json(encaissementDate);
    }

    const declarationDate = parseDate(Date_Declaration, "Date_Declaration", {
      nullable: true,
    });

    if (declarationDate?.error) {
      return res.status(400).json(declarationDate);
    }

    const validationError = validateEncaissement({
      dateEncaissement: encaissementDate,
      montant,
      moyenPaiement: hasMoyen,
      hasType,
    });

    if (validationError) {
      return res.status(400).json({
        error: validationError,
      });
    }

    if (declarationDate && !encaissementDate) {
      return res.status(400).json({
        error: "Un paiement doit être encaissé avant d'être déclaré.",
      });
    }

    const data = {
      ID_Prestation: ID_Prestation.trim(),
      Montant_Paiement: montant,

      Moyen_Paiement: hasMoyen ? Moyen_Paiement.trim() : null,

      E_Reporting_Paiement: paymentTypes.eReporting,
      E_Facture_Paiement: paymentTypes.eFacture,
      E_Other_Paiement: paymentTypes.eOther,

      Date_Encaissement: encaissementDate,
      Date_Declaration: declarationDate,
    };

    const paiement = await prisma.t_Paiements.create({
      data,
      include: paiementInclude,
    });

    return res.status(201).json(paiement);
  } catch (error) {
    console.error("Create paiement error:", error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

export async function updatePaiement(req, res) {
  try {
    const { id } = req.params;
    const body = req.body;

    const existingPaiement = await prisma.t_Paiements.findFirst({
      where: {
        ID_Paiement: id,
        ...paiementOwnerWhere(req.user.userId),
      },
    });

    if (!existingPaiement) {
      return res.status(404).json({
        error: "Paiement not found",
      });
    }

    const prestationId =
      body.ID_Prestation !== undefined
        ? body.ID_Prestation
        : existingPaiement.ID_Prestation;

    if (typeof prestationId !== "string" || !prestationId.trim()) {
      return res.status(400).json({
        error: "ID_Prestation is invalid",
      });
    }

    const montant =
      body.Montant_Paiement !== undefined
        ? parseAmount(body.Montant_Paiement)
        : Number(existingPaiement.Montant_Paiement);

    if (montant === null || !Number.isFinite(montant)) {
      return res.status(400).json({
        error: "Montant invalide",
      });
    }

    const moyenPaiement =
      body.Moyen_Paiement !== undefined
        ? body.Moyen_Paiement
        : existingPaiement.Moyen_Paiement;

    if (
      moyenPaiement !== null &&
      moyenPaiement !== undefined &&
      typeof moyenPaiement !== "string"
    ) {
      return res.status(400).json({
        error: "Moyen_Paiement is invalid",
      });
    }

    const hasMoyen =
      typeof moyenPaiement === "string" && moyenPaiement.trim() !== "";

    const paymentTypes = validatePaymentTypes({
      E_Reporting_Paiement:
        body.E_Reporting_Paiement !== undefined
          ? body.E_Reporting_Paiement
          : existingPaiement.E_Reporting_Paiement,

      E_Facture_Paiement:
        body.E_Facture_Paiement !== undefined
          ? body.E_Facture_Paiement
          : existingPaiement.E_Facture_Paiement,

      E_Other_Paiement:
        body.E_Other_Paiement !== undefined
          ? body.E_Other_Paiement
          : existingPaiement.E_Other_Paiement,
    });

    if (paymentTypes.error) {
      return res.status(400).json({
        error: paymentTypes.error,
      });
    }

    const hasType =
      paymentTypes.eReporting || paymentTypes.eFacture || paymentTypes.eOther;

    const encaissementDate =
      body.Date_Encaissement !== undefined
        ? parseDate(body.Date_Encaissement, "Date_Encaissement", {
            nullable: true,
          })
        : existingPaiement.Date_Encaissement;

    if (encaissementDate?.error) {
      return res.status(400).json(encaissementDate);
    }

    const declarationDate =
      body.Date_Declaration !== undefined
        ? parseDate(body.Date_Declaration, "Date_Declaration", {
            nullable: true,
          })
        : existingPaiement.Date_Declaration;

    if (declarationDate?.error) {
      return res.status(400).json(declarationDate);
    }

    if (existingPaiement.Date_Declaration) {
      const forbiddenChanges = [];

      if (prestationId.trim() !== existingPaiement.ID_Prestation) {
        forbiddenChanges.push("Prestation");
      }

      if (montant !== Number(existingPaiement.Montant_Paiement)) {
        forbiddenChanges.push("Montant");
      }

      if (
        (hasMoyen ? moyenPaiement.trim() : null) !==
        (existingPaiement.Moyen_Paiement || null)
      ) {
        forbiddenChanges.push("Moyen de paiement");
      }

      if (
        paymentTypes.eReporting !== existingPaiement.E_Reporting_Paiement ||
        paymentTypes.eFacture !== existingPaiement.E_Facture_Paiement ||
        paymentTypes.eOther !== existingPaiement.E_Other_Paiement
      ) {
        forbiddenChanges.push("Type de paiement");
      }

      if (
        !declarationDate ||
        declarationDate.getTime() !==
          existingPaiement.Date_Declaration.getTime()
      ) {
        forbiddenChanges.push("Date de déclaration");
      }

      if (forbiddenChanges.length > 0) {
        return res.status(403).json({
          error:
            "Ce paiement est déjà déclaré. Seules la date de réception et la date d'encaissement peuvent être modifiées.",
        });
      }

      // Un paiement déclaré doit rester encaissé.
      if (!encaissementDate) {
        return res.status(400).json({
          error:
            "Impossible de supprimer la date d'encaissement d'un paiement déjà déclaré.",
        });
      }
    }

    if (
      body.ID_Prestation !== undefined &&
      prestationId.trim() !== existingPaiement.ID_Prestation
    ) {
      const prestation = await prisma.t_Prestations.findFirst({
        where: {
          ID_Prestation: prestationId.trim(),
          Proprietaire_Prestation: {
            is: {
              ID_User: req.user.userId,
            },
          },
        },
      });

      if (!prestation) {
        return res.status(404).json({
          error: "Prestation not found",
        });
      }
    }

    const validationError = validateEncaissement({
      dateEncaissement: encaissementDate,
      montant,
      moyenPaiement: hasMoyen,
      hasType,
    });

    if (validationError) {
      return res.status(400).json({
        error: validationError,
      });
    }

    if (declarationDate && !encaissementDate) {
      return res.status(400).json({
        error: "Un paiement doit être encaissé avant d'être déclaré.",
      });
    }

    const data = {};

    if (body.ID_Prestation !== undefined) {
      data.ID_Prestation = prestationId.trim();
    }

    if (body.Montant_Paiement !== undefined) {
      data.Montant_Paiement = montant;
    }

    if (body.Moyen_Paiement !== undefined) {
      data.Moyen_Paiement = hasMoyen ? moyenPaiement.trim() : null;
    }

    if (body.E_Reporting_Paiement !== undefined) {
      data.E_Reporting_Paiement = paymentTypes.eReporting;
    }

    if (body.E_Facture_Paiement !== undefined) {
      data.E_Facture_Paiement = paymentTypes.eFacture;
    }

    if (body.E_Other_Paiement !== undefined) {
      data.E_Other_Paiement = paymentTypes.eOther;
    }

    if (body.Date_Paiement !== undefined) {
      const paiementDate = parseDate(body.Date_Paiement, "Date_Paiement");

      if (paiementDate?.error) {
        return res.status(400).json(paiementDate);
      }

      data.Date_Paiement = paiementDate;
    }

    if (body.Date_Encaissement !== undefined) {
      data.Date_Encaissement = encaissementDate;
    }

    if (body.Date_Declaration !== undefined) {
      data.Date_Declaration = declarationDate;
    }

    if (Object.keys(data).length === 0) {
      const paiement = await prisma.t_Paiements.findFirst({
        where: {
          ID_Paiement: id,
          ...paiementOwnerWhere(req.user.userId),
        },
        include: paiementInclude,
      });

      return res.json(paiement);
    }

    const paiement = await prisma.t_Paiements.update({
      where: {
        ID_Paiement: id,
      },
      data,
      include: paiementInclude,
    });

    return res.json(paiement);
  } catch (error) {
    console.error("Update paiement error:", error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

export async function deletePaiement(req, res) {
  try {
    const { id } = req.params;

    const existingPaiement = await prisma.t_Paiements.findFirst({
      where: {
        ID_Paiement: id,
        ...paiementOwnerWhere(req.user.userId),
      },
    });

    if (!existingPaiement) {
      return res.status(404).json({
        error: "Paiement not found",
      });
    }

    await prisma.t_Paiements.delete({
      where: {
        ID_Paiement: id,
      },
    });

    return res.status(204).send();
  } catch (error) {
    console.error("Delete paiement error:", error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}

export async function declarerPaiementsGroupe(req, res) {
  try {
    const { ids, type, dateDeclaration } = req.body;

    if (
      !Array.isArray(ids) ||
      ids.length === 0 ||
      ids.some((id) => typeof id !== "string" || !id.trim())
    ) {
      return res.status(400).json({
        error: "La liste des paiements est invalide.",
      });
    }

    const uniqueIds = [...new Set(ids)];

    if (uniqueIds.length !== ids.length) {
      return res.status(400).json({
        error: "La liste contient des paiements en double.",
      });
    }

    if (!["reporting", "facturing"].includes(type)) {
      return res.status(400).json({
        error: "Le type de déclaration est invalide.",
      });
    }

    const parsedDate = parseDate(dateDeclaration, "Date_Declaration");

    if (!parsedDate || parsedDate.error) {
      return res.status(400).json({
        error: "La date de déclaration est invalide.",
      });
    }

    const typeWhere =
      type === "reporting"
        ? { E_Reporting_Paiement: true }
        : { E_Facture_Paiement: true };

    const paiementWhere = {
      ID_Paiement: {
        in: uniqueIds,
      },
      Date_Encaissement: {
        not: null,
      },
      Date_Declaration: null,
      ...typeWhere,
      ...paiementOwnerWhere(req.user.userId),
    };

    await prisma.$transaction(async (tx) => {
      const paiements = await tx.t_Paiements.findMany({
        where: paiementWhere,
        select: {
          ID_Paiement: true,
        },
      });

      if (paiements.length !== uniqueIds.length) {
        const error = new Error(
          "Certains paiements ne sont plus éligibles à la déclaration. Vérifiez qu'ils sont encaissés, non déclarés et correspondent au type sélectionné.",
        );

        error.code = "PAYMENTS_NOT_ELIGIBLE";
        throw error;
      }

      const result = await tx.t_Paiements.updateMany({
        where: paiementWhere,
        data: {
          Date_Declaration: parsedDate,
        },
      });

      if (result.count !== uniqueIds.length) {
        const error = new Error(
          "La déclaration groupée n'a pas pu être effectuée. Certains paiements ont été modifiés entre-temps.",
        );

        error.code = "PAYMENTS_UPDATE_CONFLICT";
        throw error;
      }
    });

    return res.json({
      message: "Déclaration groupée effectuée avec succès.",
      count: uniqueIds.length,
      dateDeclaration: parsedDate,
    });
  } catch (error) {
    if (
      error.code === "PAYMENTS_NOT_ELIGIBLE" ||
      error.code === "PAYMENTS_UPDATE_CONFLICT"
    ) {
      return res.status(409).json({
        error: error.message,
      });
    }

    console.error("Déclaration groupée error:", error);

    return res.status(500).json({
      error: "Erreur lors de la déclaration groupée.",
    });
  }
}
