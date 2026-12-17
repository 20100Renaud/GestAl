import { describe, it, expect, vi, beforeEach } from "vitest";

import { getAll, getById, insert, update, remove } from "./demoSeed.js";

import { getDemoUser } from "./demoAuth.js";

import {
  getDemoTarifs,
  getDemoTarif,
  createDemoTarif,
  updateDemoTarif,
  deleteDemoTarif,
  copyDemoTarifs,
} from "./demoTarifs.js";

vi.mock("./demoSeed.js", () => ({
  getAll: vi.fn(),
  getById: vi.fn(),
  insert: vi.fn(),
  update: vi.fn(),
  remove: vi.fn(),
}));

vi.mock("./demoAuth.js", () => ({
  getDemoUser: vi.fn(),
}));

describe("demoTarifs", () => {
  const userId = "user-1";
  const otherUserId = "user-2";

  const tarifId = "tarif-1";

  let tarifs;
  let consultations;

  beforeEach(() => {
    vi.clearAllMocks();

    getDemoUser.mockReturnValue({
      ID_User: userId,
    });

    tarifs = [
      {
        ID_Tarif: "tarif-1",
        ID_User: userId,
        Annee_Tarif: 2026,
        Denomination_Tarif: "Consultation classique",
        Montant_Tarif: 50,
      },
      {
        ID_Tarif: "tarif-2",
        ID_User: userId,
        Annee_Tarif: 2025,
        Denomination_Tarif: "Consultation premium",
        Montant_Tarif: "80",
      },
      {
        ID_Tarif: "tarif-3",
        ID_User: otherUserId,
        Annee_Tarif: 2026,
        Denomination_Tarif: "Autre utilisateur",
        Montant_Tarif: 100,
      },
    ];

    consultations = [
      {
        ID_Consultation: "consultation-1",
        ID_Tarif: tarifId,
      },
      {
        ID_Consultation: "consultation-2",
        ID_Tarif: tarifId,
      },
    ];

    getAll.mockImplementation((table) => {
      if (table === "T_Tarifs") return tarifs;
      if (table === "T_Consultations") return consultations;
      return [];
    });

    getById.mockImplementation((table, id) => {
      if (table === "T_Tarifs") {
        return tarifs.find((t) => t.ID_Tarif === id) || null;
      }

      return null;
    });

    insert.mockImplementation((table, data) => ({
      ID_Tarif: "tarif-new",
      ...data,
    }));

    update.mockImplementation((table, id, changes) => {
      const existing = tarifs.find((t) => t.ID_Tarif === id);

      return {
        ...existing,
        ...changes,
      };
    });

    remove.mockReturnValue(undefined);
  });

  // -----------------------------------------------
  // GET ALL
  // -----------------------------------------------

  describe("getDemoTarifs", () => {
    it("retourne uniquement les tarifs de l'utilisateur", () => {
      const result = getDemoTarifs();

      expect(result).toHaveLength(2);

      expect(result.every((t) => t.ID_User === userId)).toBe(true);
    });

    it("trie les tarifs par année décroissante", () => {
      const result = getDemoTarifs();

      expect(result.map((t) => t.Annee_Tarif)).toEqual([2026, 2025]);
    });

    it("convertit les montants en nombres", () => {
      const result = getDemoTarifs();

      expect(typeof result[1].Montant_Tarif).toBe("number");
      expect(result[1].Montant_Tarif).toBe(80);
    });

    it("ajoute le nombre de consultations associées", () => {
      const result = getDemoTarifs();

      const tarif = result.find((t) => t.ID_Tarif === tarifId);

      expect(tarif._count.Consultations_Tarif).toBe(2);
    });

    it("retourne une liste vide sans tarif", () => {
      tarifs = [];

      expect(getDemoTarifs()).toEqual([]);
    });

    it("trie les dénominations alphabétiquement à année égale", () => {
      tarifs = [
        {
          ID_Tarif: "t1",
          ID_User: userId,
          Annee_Tarif: 2026,
          Denomination_Tarif: "Zoologie",
          Montant_Tarif: 10,
        },
        {
          ID_Tarif: "t2",
          ID_User: userId,
          Annee_Tarif: 2026,
          Denomination_Tarif: "Anatomie",
          Montant_Tarif: 20,
        },
      ];

      const result = getDemoTarifs();

      expect(result.map((t) => t.Denomination_Tarif)).toEqual([
        "Anatomie",
        "Zoologie",
      ]);
    });
  });

  // -----------------------------------------------
  // GET BY ID
  // -----------------------------------------------

  describe("getDemoTarif", () => {
    it("retourne un tarif appartenant à l'utilisateur", () => {
      const result = getDemoTarif(tarifId);

      expect(result.ID_Tarif).toBe(tarifId);
    });

    it("refuse un tarif inexistant", () => {
      expect(() => getDemoTarif("inconnu")).toThrow("Tarif not found");
    });

    it("refuse un tarif appartenant à un autre utilisateur", () => {
      expect(() => getDemoTarif("tarif-3")).toThrow("Tarif not found");
    });

    it("refuse un utilisateur DEMO introuvable", () => {
      getDemoUser.mockReturnValue(null);

      expect(() => getDemoTarif(tarifId)).toThrow(
        "Utilisateur DEMO introuvable.",
      );
    });
  });

  // -----------------------------------------------
  // CREATE
  // -----------------------------------------------

  describe("createDemoTarif", () => {
    const validData = {
      Annee_Tarif: 2026,
      Denomination_Tarif: "Consultation classique",
      Montant_Tarif: 50,
    };

    it("crée un tarif valide", () => {
      const result = createDemoTarif(validData);

      expect(insert).toHaveBeenCalledWith("T_Tarifs", {
        ID_User: userId,
        Annee_Tarif: 2026,
        Denomination_Tarif: "Consultation classique",
        Montant_Tarif: 50,
      });

      expect(result.ID_Tarif).toBe("tarif-new");
    });

    it("accepte une année sous forme de chaîne", () => {
      createDemoTarif({
        ...validData,
        Annee_Tarif: "2026",
      });

      expect(insert).toHaveBeenCalledWith(
        "T_Tarifs",
        expect.objectContaining({
          Annee_Tarif: 2026,
        }),
      );
    });

    it("refuse une année manquante", () => {
      expect(() =>
        createDemoTarif({
          ...validData,
          Annee_Tarif: undefined,
        }),
      ).toThrow("Year and denomination are required");
    });

    it.each([1999, 2101, "abc", 2026.5])(
      "refuse une année invalide : %s",
      (year) => {
        expect(() =>
          createDemoTarif({
            ...validData,
            Annee_Tarif: year,
          }),
        ).toThrow("Année invalide");
      },
    );

    it("refuse une dénomination vide", () => {
      expect(() =>
        createDemoTarif({
          ...validData,
          Denomination_Tarif: "   ",
        }),
      ).toThrow("Year and denomination are required");
    });

    it("supprime les espaces autour de la dénomination", () => {
      createDemoTarif({
        ...validData,
        Denomination_Tarif: "  Consultation  ",
      });

      expect(insert).toHaveBeenCalledWith(
        "T_Tarifs",
        expect.objectContaining({
          Denomination_Tarif: "Consultation",
        }),
      );
    });

    it("utilise zéro si le montant est absent", () => {
      createDemoTarif({
        ...validData,
        Montant_Tarif: undefined,
      });

      expect(insert).toHaveBeenCalledWith(
        "T_Tarifs",
        expect.objectContaining({
          Montant_Tarif: 0,
        }),
      );
    });

    it("refuse un montant négatif", () => {
      expect(() =>
        createDemoTarif({
          ...validData,
          Montant_Tarif: -10,
        }),
      ).toThrow("Invalid amount");
    });

    it("refuse un montant non numérique", () => {
      expect(() =>
        createDemoTarif({
          ...validData,
          Montant_Tarif: "abc",
        }),
      ).toThrow("Invalid amount");
    });
  });

  // -----------------------------------------------
  // UPDATE
  // -----------------------------------------------

  describe("updateDemoTarif", () => {
    const validData = {
      Annee_Tarif: 2026,
      Denomination_Tarif: "Nouveau tarif",
      Montant_Tarif: 60,
    };

    it("modifie un tarif non associé", () => {
      consultations = [];

      const result = updateDemoTarif(tarifId, validData);

      expect(update).toHaveBeenCalledWith("T_Tarifs", tarifId, {
        Annee_Tarif: 2026,
        Denomination_Tarif: "Nouveau tarif",
        Montant_Tarif: 60,
      });

      expect(result.Denomination_Tarif).toBe("Nouveau tarif");
    });

    it("refuse un tarif inexistant", () => {
      expect(() => updateDemoTarif("inconnu", validData)).toThrow(
        "Tarif not found",
      );
    });

    it("autorise la modification de la dénomination d'un tarif associé", () => {
      const result = updateDemoTarif(tarifId, {
        Annee_Tarif: 2026,
        Denomination_Tarif: "Nouvelle dénomination",
        Montant_Tarif: 50,
      });

      expect(update).toHaveBeenCalledWith("T_Tarifs", tarifId, {
        Annee_Tarif: 2026,
        Denomination_Tarif: "Nouvelle dénomination",
        Montant_Tarif: 50,
      });

      expect(result.Denomination_Tarif).toBe("Nouvelle dénomination");
    });

    it("refuse la modification du montant d'un tarif associé", () => {
      expect(() =>
        updateDemoTarif(tarifId, {
          ...validData,
          Montant_Tarif: 60,
        }),
      ).toThrow(
        "Impossible de modifier l'année ou le montant de ce tarif car il est associé à une ou plusieurs consultations.",
      );
    });

    it("refuse la modification de l'année d'un tarif associé", () => {
      expect(() =>
        updateDemoTarif(tarifId, {
          ...validData,
          Annee_Tarif: 2027,
          Montant_Tarif: 50,
        }),
      ).toThrow(
        "Impossible de modifier l'année ou le montant de ce tarif car il est associé à une ou plusieurs consultations.",
      );
    });

    it("refuse une dénomination vide", () => {
      expect(() =>
        updateDemoTarif(tarifId, {
          ...validData,
          Denomination_Tarif: "",
        }),
      ).toThrow("Year and denomination are required");
    });

    it("refuse un montant négatif", () => {
      consultations = [];

      expect(() =>
        updateDemoTarif(tarifId, {
          ...validData,
          Montant_Tarif: -10,
        }),
      ).toThrow("Invalid amount");
    });

    it("conserve l'année et le montant d'un tarif associé", () => {
      const result = updateDemoTarif(tarifId, {
        Annee_Tarif: 2026,
        Denomination_Tarif: "Tarif renommé",
        Montant_Tarif: 50,
      });

      expect(result.Annee_Tarif).toBe(2026);
      expect(result.Montant_Tarif).toBe(50);
    });
  });

  // -----------------------------------------------
  // DELETE
  // -----------------------------------------------

  describe("deleteDemoTarif", () => {
    it("supprime un tarif non associé", () => {
      consultations = [];

      const result = deleteDemoTarif(tarifId);

      expect(remove).toHaveBeenCalledWith("T_Tarifs", tarifId);

      expect(result).toBeNull();
    });

    it("refuse la suppression d'un tarif inexistant", () => {
      expect(() => deleteDemoTarif("inconnu")).toThrow("Tarif not found");

      expect(remove).not.toHaveBeenCalled();
    });

    it("refuse la suppression d'un tarif utilisé", () => {
      expect(() => deleteDemoTarif(tarifId)).toThrow(
        "Impossible de supprimer ce tarif car il est utilisé par une ou plusieurs consultations",
      );

      expect(remove).not.toHaveBeenCalled();
    });

    it("refuse la suppression d'un tarif appartenant à un autre utilisateur", () => {
      expect(() => deleteDemoTarif("tarif-3")).toThrow("Tarif not found");

      expect(remove).not.toHaveBeenCalled();
    });
  });

  // -----------------------------------------------
  // COPY
  // -----------------------------------------------

  describe("copyDemoTarifs", () => {
    it("copie les tarifs vers une nouvelle année", () => {
      const result = copyDemoTarifs(2026, 2027, ["tarif-1"]);

      expect(insert).toHaveBeenCalledOnce();

      expect(insert).toHaveBeenCalledWith("T_Tarifs", {
        ID_User: userId,
        Annee_Tarif: 2027,
        Denomination_Tarif: "Consultation classique",
        Montant_Tarif: 50,
      });

      expect(result).toEqual({
        message: "1 tarif(s) copié(s) avec succès",
        count: 1,
        targetYear: 2027,
      });
    });

    it("refuse deux années identiques", () => {
      expect(() => copyDemoTarifs(2026, 2026, ["tarif-1"])).toThrow(
        "Les années doivent être différentes",
      );
    });

    it("refuse une sélection vide", () => {
      expect(() => copyDemoTarifs(2026, 2027, [])).toThrow(
        "Sélection de tarifs invalide",
      );
    });

    it("refuse une sélection non valide", () => {
      expect(() => copyDemoTarifs(2026, 2027, ["", "tarif-1"])).toThrow(
        "Sélection de tarifs invalide",
      );
    });

    it("refuse les doublons dans la sélection", () => {
      expect(() => copyDemoTarifs(2026, 2027, ["tarif-1", "tarif-1"])).toThrow(
        "Sélection de tarifs invalide",
      );
    });

    it("refuse un tarif qui n'appartient pas à l'utilisateur", () => {
      expect(() => copyDemoTarifs(2026, 2027, ["tarif-3"])).toThrow(
        "Un ou plusieurs tarifs sélectionnés sont invalides",
      );

      expect(insert).not.toHaveBeenCalled();
    });

    it("refuse une année cible contenant déjà des tarifs", () => {
      tarifs.push({
        ID_Tarif: "tarif-target",
        ID_User: userId,
        Annee_Tarif: 2027,
        Denomination_Tarif: "Tarif existant",
        Montant_Tarif: 30,
      });

      expect(() => copyDemoTarifs(2026, 2027, ["tarif-1"])).toThrow(
        "Des tarifs existent déjà pour cette année",
      );

      expect(insert).not.toHaveBeenCalled();
    });

    it("copie plusieurs tarifs", () => {
      const result = copyDemoTarifs(2026, 2027, ["tarif-1"]);

      expect(result.count).toBe(1);
      expect(insert).toHaveBeenCalledOnce();
    });

    it("refuse une année source invalide", () => {
      expect(() => copyDemoTarifs("abc", 2027, ["tarif-1"])).toThrow(
        "Année invalide",
      );
    });

    it("refuse une année cible invalide", () => {
      expect(() => copyDemoTarifs(2026, 2101, ["tarif-1"])).toThrow(
        "Année invalide",
      );
    });

    it("refuse un utilisateur DEMO introuvable", () => {
      getDemoUser.mockReturnValue(null);

      expect(() => copyDemoTarifs(2026, 2027, ["tarif-1"])).toThrow(
        "Utilisateur DEMO introuvable.",
      );
    });
  });
});
