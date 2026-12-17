// frontend/src/demo/demoPaiements.test.js

import { describe, it, expect, vi, beforeEach } from "vitest";

import {
  demoGetAll,
  demoGetById,
  demoCreate,
  demoUpdate,
  demoDelete,
} from "./demoApi.js";

import {
  getDemoPaiements,
  getDemoPaiement,
  createDemoPaiement,
  updateDemoPaiement,
  deleteDemoPaiement,
  declarerDemoPaiementsGroupe,
} from "./demoPaiements.js";

vi.mock("./demoApi.js", () => ({
  demoGetAll: vi.fn(),
  demoGetById: vi.fn(),
  demoCreate: vi.fn(),
  demoUpdate: vi.fn(),
  demoDelete: vi.fn(),
}));

describe("demoPaiements", () => {
  const userId = "user-1";
  const prestationId = "prestation-1";
  const paiementId = "paiement-1";

  let prestations;
  let proprietaires;
  let paiements;

  beforeEach(() => {
    vi.clearAllMocks();

    prestations = [
      {
        ID_Prestation: prestationId,
        ID_Proprietaire: "proprietaire-1",
        ID_Lieu: "lieu-1",
        ID_Deplacement: "deplacement-1",
      },
    ];

    proprietaires = [
      {
        ID_Proprietaire: "proprietaire-1",
        ID_User: userId,
      },
      {
        ID_Proprietaire: "lieu-1",
        ID_User: userId,
      },
    ];

    paiements = [
      {
        ID_Paiement: paiementId,
        ID_Prestation: prestationId,
        Montant_Paiement: 100,
        Moyen_Paiement: "Virement",
        E_Reporting_Paiement: true,
        E_Facture_Paiement: false,
        E_Other_Paiement: false,
        Date_Encaissement: "2026-01-10T00:00:00.000Z",
        Date_Declaration: null,
        Date_Paiement: "2026-01-10T00:00:00.000Z",
      },
    ];

    demoGetAll.mockImplementation((table) => {
      if (table === "T_Paiements") return paiements;
      return [];
    });

    demoGetById.mockImplementation((table, id) => {
      if (table === "T_Paiements") {
        return paiements.find((p) => p.ID_Paiement === id) || null;
      }

      if (table === "T_Prestations") {
        return prestations.find((p) => p.ID_Prestation === id) || null;
      }

      if (table === "T_Proprietaires") {
        return proprietaires.find((p) => p.ID_Proprietaire === id) || null;
      }

      return null;
    });

    demoCreate.mockImplementation((table, data) => ({
      ID_Paiement: "paiement-new",
      ...data,
    }));

    demoUpdate.mockImplementation((table, id, changes) => {
      if (table === "T_Paiements") {
        const index = paiements.findIndex((p) => p.ID_Paiement === id);

        if (index === -1) return null;

        paiements[index] = {
          ...paiements[index],
          ...changes,
        };

        return paiements[index];
      }

      return null;
    });

    demoDelete.mockReturnValue(undefined);
  });

  // --------------------------------------------------
  // GET ALL
  // --------------------------------------------------

  describe("getDemoPaiements", () => {
    it("retourne les paiements", () => {
      const result = getDemoPaiements(userId);

      expect(result).toHaveLength(1);
      expect(result[0].ID_Paiement).toBe(paiementId);
    });

    it("filtre les paiements appartenant à un autre utilisateur", () => {
      const result = getDemoPaiements("autre-user");

      expect(result).toHaveLength(0);
    });

    it("retourne une liste vide sans paiement", () => {
      demoGetAll.mockReturnValue([]);

      expect(getDemoPaiements(userId)).toEqual([]);
    });
  });

  // --------------------------------------------------
  // GET BY ID
  // --------------------------------------------------

  describe("getDemoPaiement", () => {
    it("retourne un paiement existant", () => {
      const result = getDemoPaiement(paiementId, userId);

      expect(result.ID_Paiement).toBe(paiementId);
      expect(result.Prestation_Paiement).not.toBeNull();
    });

    it("refuse un paiement inexistant", () => {
      expect(() => getDemoPaiement("inconnu", userId)).toThrow(
        "Paiement non trouvé.",
      );
    });

    it("refuse un paiement appartenant à un autre utilisateur", () => {
      expect(() => getDemoPaiement(paiementId, "autre-user")).toThrow(
        "Prestation non trouvée.",
      );
    });
  });

  // --------------------------------------------------
  // CREATE
  // --------------------------------------------------

  describe("createDemoPaiement", () => {
    const validData = {
      ID_Prestation: prestationId,
      Montant_Paiement: 100,
      Moyen_Paiement: "Virement",
      E_Reporting_Paiement: true,
    };

    it("crée un paiement valide", () => {
      const result = createDemoPaiement(validData, userId);

      expect(demoCreate).toHaveBeenCalledOnce();
      expect(demoCreate).toHaveBeenCalledWith(
        "T_Paiements",
        expect.objectContaining({
          ID_Prestation: prestationId,
          Montant_Paiement: 100,
          Moyen_Paiement: "Virement",
          E_Reporting_Paiement: true,
          E_Facture_Paiement: false,
          E_Other_Paiement: false,
        }),
      );

      expect(result.ID_Paiement).toBe("paiement-new");
    });

    it("refuse une prestation manquante", () => {
      expect(() =>
        createDemoPaiement({ ...validData, ID_Prestation: "" }, userId),
      ).toThrow("ID_Prestation est obligatoire.");
    });

    it("refuse un montant négatif", () => {
      expect(() =>
        createDemoPaiement({ ...validData, Montant_Paiement: -10 }, userId),
      ).toThrow("Montant invalide.");
    });

    it("refuse un montant non numérique", () => {
      expect(() =>
        createDemoPaiement({ ...validData, Montant_Paiement: "abc" }, userId),
      ).toThrow("Montant invalide.");
    });

    it("refuse plusieurs types de paiement", () => {
      expect(() =>
        createDemoPaiement(
          {
            ...validData,
            E_Facture_Paiement: true,
          },
          userId,
        ),
      ).toThrow("Un seul type de paiement peut être sélectionné.");
    });

    it("refuse un type de paiement non booléen", () => {
      expect(() =>
        createDemoPaiement(
          {
            ...validData,
            E_Reporting_Paiement: "true",
          },
          userId,
        ),
      ).toThrow("E_Reporting_Paiement doit être un booléen.");
    });

    it("refuse une date invalide", () => {
      expect(() =>
        createDemoPaiement(
          {
            ...validData,
            Date_Encaissement: "date-invalide",
          },
          userId,
        ),
      ).toThrow("Date_Encaissement invalide.");
    });

    it("refuse un encaissement sans montant positif", () => {
      expect(() =>
        createDemoPaiement(
          {
            ...validData,
            Montant_Paiement: 0,
            Date_Encaissement: "2026-01-10",
          },
          userId,
        ),
      ).toThrow("Un montant supérieur à zéro est nécessaire pour encaisser.");
    });

    it("refuse un encaissement sans moyen de paiement", () => {
      expect(() =>
        createDemoPaiement(
          {
            ...validData,
            Moyen_Paiement: "",
            Date_Encaissement: "2026-01-10",
          },
          userId,
        ),
      ).toThrow("Un moyen de paiement est nécessaire pour encaisser.");
    });

    it("refuse une déclaration sans encaissement", () => {
      expect(() =>
        createDemoPaiement(
          {
            ...validData,
            Date_Declaration: "2026-01-10",
          },
          userId,
        ),
      ).toThrow("Un paiement doit être encaissé avant d'être déclaré.");
    });
  });

  // --------------------------------------------------
  // UPDATE
  // --------------------------------------------------

  describe("updateDemoPaiement", () => {
    it("modifie le montant d'un paiement", () => {
      updateDemoPaiement(paiementId, { Montant_Paiement: 150 }, userId);

      expect(demoUpdate).toHaveBeenCalledWith("T_Paiements", paiementId, {
        Montant_Paiement: 150,
      });
    });

    it("refuse un paiement inexistant", () => {
      expect(() => updateDemoPaiement("inconnu", {}, userId)).toThrow(
        "Paiement non trouvé.",
      );
    });

    it("refuse un montant négatif", () => {
      expect(() =>
        updateDemoPaiement(paiementId, { Montant_Paiement: -10 }, userId),
      ).toThrow("Montant invalide.");
    });

    it("ne fait rien si aucune modification n'est demandée", () => {
      const result = updateDemoPaiement(paiementId, {}, userId);

      expect(demoUpdate).not.toHaveBeenCalled();
      expect(result.ID_Paiement).toBe(paiementId);
    });

    it("refuse un moyen de paiement non valide", () => {
      expect(() =>
        updateDemoPaiement(paiementId, { Moyen_Paiement: 123 }, userId),
      ).toThrow("Moyen de paiement invalide.");
    });

    it("interdit de modifier le montant d'un paiement déclaré", () => {
      paiements[0].Date_Declaration = "2026-01-15T00:00:00.000Z";

      expect(() =>
        updateDemoPaiement(paiementId, { Montant_Paiement: 200 }, userId),
      ).toThrow(
        "Ce paiement est déjà déclaré. Seules la date de réception et la date d'encaissement peuvent être modifiées.",
      );
    });

    it("autorise la modification de la date d'encaissement après déclaration", () => {
      paiements[0].Date_Declaration = "2026-01-15T00:00:00.000Z";

      updateDemoPaiement(
        paiementId,
        { Date_Encaissement: "2026-01-12" },
        userId,
      );

      expect(demoUpdate).toHaveBeenCalled();
    });

    it("refuse la suppression de la date d'encaissement après déclaration", () => {
      paiements[0].Date_Declaration = "2026-01-15T00:00:00.000Z";

      expect(() =>
        updateDemoPaiement(paiementId, { Date_Encaissement: null }, userId),
      ).toThrow(
        "Impossible de supprimer la date d'encaissement d'un paiement déjà déclaré.",
      );
    });
  });

  // --------------------------------------------------
  // DELETE
  // --------------------------------------------------

  describe("deleteDemoPaiement", () => {
    it("supprime un paiement existant", () => {
      const result = deleteDemoPaiement(paiementId, userId);

      expect(demoDelete).toHaveBeenCalledWith("T_Paiements", paiementId);

      expect(result).toBeNull();
    });

    it("refuse de supprimer un paiement inexistant", () => {
      expect(() => deleteDemoPaiement("inconnu", userId)).toThrow(
        "Paiement non trouvé.",
      );
    });

    it("refuse la suppression d'un paiement appartenant à un autre utilisateur", () => {
      expect(() => deleteDemoPaiement(paiementId, "autre-user")).toThrow(
        "Prestation non trouvée.",
      );

      expect(demoDelete).not.toHaveBeenCalled();
    });
  });

  // --------------------------------------------------
  // DECLARATION GROUPEE
  // --------------------------------------------------

  describe("declarerDemoPaiementsGroupe", () => {
    it("déclare plusieurs paiements éligibles", () => {
      const result = declarerDemoPaiementsGroupe(
        {
          ids: [paiementId],
          type: "reporting",
          dateDeclaration: "2026-01-20",
        },
        userId,
      );

      expect(demoUpdate).toHaveBeenCalledWith("T_Paiements", paiementId, {
        Date_Declaration: "2026-01-20T00:00:00.000Z",
      });

      expect(result).toEqual({
        message: "Déclaration groupée effectuée avec succès.",
        count: 1,
        dateDeclaration: "2026-01-20T00:00:00.000Z",
      });
    });

    it("refuse une liste vide", () => {
      expect(() =>
        declarerDemoPaiementsGroupe(
          {
            ids: [],
            type: "reporting",
            dateDeclaration: "2026-01-20",
          },
          userId,
        ),
      ).toThrow("La liste des paiements est invalide.");
    });

    it("refuse les doublons", () => {
      expect(() =>
        declarerDemoPaiementsGroupe(
          {
            ids: [paiementId, paiementId],
            type: "reporting",
            dateDeclaration: "2026-01-20",
          },
          userId,
        ),
      ).toThrow("La liste contient des paiements en double.");
    });

    it("refuse un type de déclaration invalide", () => {
      expect(() =>
        declarerDemoPaiementsGroupe(
          {
            ids: [paiementId],
            type: "autre",
            dateDeclaration: "2026-01-20",
          },
          userId,
        ),
      ).toThrow("Le type de déclaration est invalide.");
    });

    it("refuse une date de déclaration invalide", () => {
      expect(() =>
        declarerDemoPaiementsGroupe(
          {
            ids: [paiementId],
            type: "reporting",
            dateDeclaration: "invalide",
          },
          userId,
        ),
      ).toThrow("Date_Declaration invalide.");
    });

    it("refuse un paiement non encaissé", () => {
      paiements[0].Date_Encaissement = null;

      expect(() =>
        declarerDemoPaiementsGroupe(
          {
            ids: [paiementId],
            type: "reporting",
            dateDeclaration: "2026-01-20",
          },
          userId,
        ),
      ).toThrow("Certains paiements ne sont plus éligibles à la déclaration.");
    });

    it("refuse un paiement déjà déclaré", () => {
      paiements[0].Date_Declaration = "2026-01-15T00:00:00.000Z";

      expect(() =>
        declarerDemoPaiementsGroupe(
          {
            ids: [paiementId],
            type: "reporting",
            dateDeclaration: "2026-01-20",
          },
          userId,
        ),
      ).toThrow("Certains paiements ne sont plus éligibles à la déclaration.");
    });
  });
});
