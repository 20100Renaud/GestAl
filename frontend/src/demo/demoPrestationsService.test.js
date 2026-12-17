import { describe, it, expect, vi, beforeEach } from "vitest";

import { demoGetById, demoFind, demoUpdate } from "./demoApi.js";

import { recalculateDemoPrestationAmount } from "./demoPrestationsService.js";

vi.mock("./demoApi.js", () => ({
  demoGetById: vi.fn(),
  demoFind: vi.fn(),
  demoUpdate: vi.fn(),
}));

describe("demoPrestationsService", () => {
  const prestationId = "prestation-1";

  let prestation;
  let deplacement;
  let consultations;
  let tarifs;

  beforeEach(() => {
    vi.clearAllMocks();

    prestation = {
      ID_Prestation: prestationId,
      ID_Deplacement: "deplacement-1",
      Remise_Prestation: 10,
      Montant_Prestation: 0,
    };

    deplacement = {
      ID_Deplacement: "deplacement-1",
      Montant_Deplacement: 20,
    };

    consultations = [
      {
        ID_Consultation: "consultation-1",
        ID_Prestation: prestationId,
        ID_Tarif: "tarif-1",
        Quantite_Consultation: 2,
      },
    ];

    tarifs = [
      {
        ID_Tarif: "tarif-1",
        Montant_Tarif: 50,
      },
    ];

    demoGetById.mockImplementation((table, id) => {
      if (table === "T_Prestations") {
        return prestation?.ID_Prestation === id ? prestation : null;
      }

      if (table === "T_Deplacements") {
        return deplacement?.ID_Deplacement === id ? deplacement : null;
      }

      if (table === "T_Tarifs") {
        return tarifs.find((tarif) => tarif.ID_Tarif === id) || null;
      }

      return null;
    });

    demoFind.mockImplementation((table, predicate) => {
      if (table === "T_Consultations") {
        return consultations.filter(predicate);
      }

      return [];
    });

    demoUpdate.mockImplementation((table, id, changes) => ({
      ...prestation,
      ...changes,
    }));
  });

  // -----------------------------------------------
  // RECALCUL DU MONTANT
  // -----------------------------------------------

  describe("recalculateDemoPrestationAmount", () => {
    it("recalcule correctement le montant d'une prestation", () => {
      const result = recalculateDemoPrestationAmount(prestationId);

      // Déplacement : 20
      // Consultations : 50 x 2 = 100
      // Remise : 10
      // Total : 110

      expect(demoUpdate).toHaveBeenCalledWith("T_Prestations", prestationId, {
        Montant_Prestation: 110,
      });

      expect(result.Montant_Prestation).toBe(110);
    });

    it("refuse une prestation inexistante", () => {
      prestation = null;

      expect(() => recalculateDemoPrestationAmount(prestationId)).toThrow(
        "Prestation non trouvée",
      );

      expect(demoUpdate).not.toHaveBeenCalled();
    });

    it("refuse un déplacement inexistant", () => {
      deplacement = null;

      expect(() => recalculateDemoPrestationAmount(prestationId)).toThrow(
        "Déplacement non trouvé",
      );

      expect(demoUpdate).not.toHaveBeenCalled();
    });

    it("calcule le montant sans consultation", () => {
      consultations = [];

      const result = recalculateDemoPrestationAmount(prestationId);

      // 20 - 10 = 10

      expect(result.Montant_Prestation).toBe(10);
    });

    it("calcule le montant avec plusieurs consultations", () => {
      consultations = [
        {
          ID_Prestation: prestationId,
          ID_Tarif: "tarif-1",
          Quantite_Consultation: 2,
        },
        {
          ID_Prestation: prestationId,
          ID_Tarif: "tarif-2",
          Quantite_Consultation: 3,
        },
      ];

      tarifs.push({
        ID_Tarif: "tarif-2",
        Montant_Tarif: 30,
      });

      const result = recalculateDemoPrestationAmount(prestationId);

      // Déplacement : 20
      // Tarif 1 : 50 x 2 = 100
      // Tarif 2 : 30 x 3 = 90
      // Remise : 10
      // Total : 200

      expect(result.Montant_Prestation).toBe(200);
    });

    it("refuse un tarif de consultation inexistant", () => {
      consultations[0].ID_Tarif = "tarif-inexistant";

      expect(() => recalculateDemoPrestationAmount(prestationId)).toThrow(
        "Tarif de consultation introuvable",
      );

      expect(demoUpdate).not.toHaveBeenCalled();
    });

    it("utilise une remise égale à zéro si elle est absente", () => {
      prestation.Remise_Prestation = undefined;

      const result = recalculateDemoPrestationAmount(prestationId);

      // 20 + 100 = 120

      expect(result.Montant_Prestation).toBe(120);
    });

    it("utilise une remise égale à zéro si elle est null", () => {
      prestation.Remise_Prestation = null;

      const result = recalculateDemoPrestationAmount(prestationId);

      expect(result.Montant_Prestation).toBe(120);
    });

    it("ne permet pas un montant final négatif", () => {
      prestation.Remise_Prestation = 500;

      const result = recalculateDemoPrestationAmount(prestationId);

      expect(result.Montant_Prestation).toBe(0);
    });

    it("convertit les montants sous forme de chaînes numériques", () => {
      deplacement.Montant_Deplacement = "20";
      tarifs[0].Montant_Tarif = "50";
      consultations[0].Quantite_Consultation = "2";
      prestation.Remise_Prestation = "10";

      const result = recalculateDemoPrestationAmount(prestationId);

      expect(result.Montant_Prestation).toBe(110);
    });

    it("ne prend en compte que les consultations de la prestation concernée", () => {
      consultations.push({
        ID_Prestation: "autre-prestation",
        ID_Tarif: "tarif-1",
        Quantite_Consultation: 10,
      });

      const result = recalculateDemoPrestationAmount(prestationId);

      expect(result.Montant_Prestation).toBe(110);
    });

    it("appelle demoUpdate une seule fois", () => {
      recalculateDemoPrestationAmount(prestationId);

      expect(demoUpdate).toHaveBeenCalledOnce();
    });
  });
});
