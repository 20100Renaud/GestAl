import { describe, it, expect, beforeEach } from "vitest";

import {
  getDemoConsultationZonages,
  createDemoConsultationZonage,
  updateDemoConsultationZonage,
  deleteDemoConsultationZonage,
} from "./demoConsultation-zonages.js";

import { resetDemoApplication, getAll } from "./demoSeed.js";

describe("demoConsultation-zonages", () => {
  beforeEach(() => {
    resetDemoApplication();
  });

  // --------------------------------------------------
  // GET
  // --------------------------------------------------

  describe("getDemoConsultationZonages", () => {
    it("retourne les zonages associés à une consultation", () => {
      const result = getDemoConsultationZonages("demo-consultation-001");

      expect(result).toHaveLength(3);
    });

    it("enrichit les associations avec les informations du zonage", () => {
      const result = getDemoConsultationZonages("demo-consultation-001");

      expect(result[0].Zonage).toBeDefined();
      expect(result[0].Zonage.ID_Zonage).toBeDefined();
      expect(result[0].Zonage.Nom_Zonage).toBeDefined();
    });

    it("conserve les informations de l'association", () => {
      const result = getDemoConsultationZonages("demo-consultation-001");

      const association = result.find(
        (item) => item.ID_Consultation_Zonage === "demo-cz-001",
      );

      expect(association).toBeDefined();
      expect(association.ID_Consultation).toBe("demo-consultation-001");
      expect(association.ID_Zonage).toBe("demo-zonage-001");
      expect(association.Commentaire_Zonage).toBe("Restriction de mobilité.");
    });

    it("trie les zonages par nom", () => {
      const result = getDemoConsultationZonages("demo-consultation-001");

      const names = result.map((item) => item.Zonage.Nom_Zonage);

      expect(names).toEqual([...names].sort());
    });

    it("retourne un tableau vide si aucun zonage n'est associé", () => {
      const result = getDemoConsultationZonages("demo-consultation-002");

      expect(result).toEqual([]);
    });

    it("ignore les associations dont le zonage est inexistant", () => {
      const result = getDemoConsultationZonages("demo-consultation-001");

      expect(result.every((item) => item.Zonage !== null)).toBe(true);
    });

    it("accepte un identifiant numérique converti en chaîne", () => {
      expect(() => getDemoConsultationZonages(123456)).toThrow(
        "Consultation non trouvée",
      );
    });

    it("refuse une consultation inexistante", () => {
      expect(() => getDemoConsultationZonages("inexistant")).toThrow(
        "Consultation non trouvée",
      );
    });
  });

  // --------------------------------------------------
  // CREATE
  // --------------------------------------------------

  describe("createDemoConsultationZonage", () => {
    it("crée une association consultation / zonage", () => {
      const result = createDemoConsultationZonage("demo-consultation-002", {
        ID_Zonage: "demo-zonage-001",
      });

      expect(result).toBeDefined();
      expect(result.ID_Consultation).toBe("demo-consultation-002");
      expect(result.ID_Zonage).toBe("demo-zonage-001");
    });

    it("enrichit l'association créée avec le zonage", () => {
      const result = createDemoConsultationZonage("demo-consultation-002", {
        ID_Zonage: "demo-zonage-001",
      });

      expect(result.Zonage.ID_Zonage).toBe("demo-zonage-001");
    });

    it("enregistre un commentaire", () => {
      const result = createDemoConsultationZonage("demo-consultation-002", {
        ID_Zonage: "demo-zonage-001",
        Commentaire_Zonage: "Nouveau commentaire",
      });

      expect(result.Commentaire_Zonage).toBe("Nouveau commentaire");
    });

    it("supprime les espaces autour du commentaire", () => {
      const result = createDemoConsultationZonage("demo-consultation-002", {
        ID_Zonage: "demo-zonage-001",
        Commentaire_Zonage: "  Test commentaire  ",
      });

      expect(result.Commentaire_Zonage).toBe("Test commentaire");
    });

    it("convertit un commentaire vide en null", () => {
      const result = createDemoConsultationZonage("demo-consultation-002", {
        ID_Zonage: "demo-zonage-001",
        Commentaire_Zonage: "   ",
      });

      expect(result.Commentaire_Zonage).toBeNull();
    });

    it("accepte un commentaire absent", () => {
      const result = createDemoConsultationZonage("demo-consultation-002", {
        ID_Zonage: "demo-zonage-001",
      });

      expect(result.Commentaire_Zonage).toBeNull();
    });

    it("refuse un identifiant de zonage absent", () => {
      expect(() =>
        createDemoConsultationZonage("demo-consultation-002", {}),
      ).toThrow("ID_Zonage is required");
    });

    it("refuse un identifiant de zonage vide", () => {
      expect(() =>
        createDemoConsultationZonage("demo-consultation-002", {
          ID_Zonage: "   ",
        }),
      ).toThrow("ID_Zonage is required");
    });

    it("refuse une consultation inexistante", () => {
      expect(() =>
        createDemoConsultationZonage("inexistant", {
          ID_Zonage: "demo-zonage-001",
        }),
      ).toThrow("Consultation not found");
    });

    it("refuse un zonage inexistant", () => {
      expect(() =>
        createDemoConsultationZonage("demo-consultation-002", {
          ID_Zonage: "inexistant",
        }),
      ).toThrow("Zonage not found");
    });

    it("refuse un zonage déjà associé à la consultation", () => {
      expect(() =>
        createDemoConsultationZonage("demo-consultation-001", {
          ID_Zonage: "demo-zonage-001",
        }),
      ).toThrow("Zonage already assigned to this consultation");
    });

    it("ne crée pas de doublon après un refus", () => {
      const before = getAll("T_Consultation_Zonages").length;

      expect(() =>
        createDemoConsultationZonage("demo-consultation-001", {
          ID_Zonage: "demo-zonage-001",
        }),
      ).toThrow();

      expect(getAll("T_Consultation_Zonages")).toHaveLength(before);
    });

    it("enregistre réellement l'association dans la base DEMO", () => {
      createDemoConsultationZonage("demo-consultation-002", {
        ID_Zonage: "demo-zonage-001",
      });

      const associations = getAll("T_Consultation_Zonages");

      expect(
        associations.some(
          (item) =>
            item.ID_Consultation === "demo-consultation-002" &&
            item.ID_Zonage === "demo-zonage-001",
        ),
      ).toBe(true);
    });
  });

  // --------------------------------------------------
  // UPDATE
  // --------------------------------------------------

  describe("updateDemoConsultationZonage", () => {
    it("modifie le commentaire d'une association", () => {
      const result = updateDemoConsultationZonage(
        "demo-consultation-001",
        "demo-zonage-001",
        {
          Commentaire_Zonage: "Commentaire modifié",
        },
      );

      expect(result.Commentaire_Zonage).toBe("Commentaire modifié");
    });

    it("conserve les identifiants de l'association", () => {
      const result = updateDemoConsultationZonage(
        "demo-consultation-001",
        "demo-zonage-001",
        {
          Commentaire_Zonage: "Modification",
        },
      );

      expect(result.ID_Consultation).toBe("demo-consultation-001");

      expect(result.ID_Zonage).toBe("demo-zonage-001");
    });

    it("enrichit le résultat avec le zonage", () => {
      const result = updateDemoConsultationZonage(
        "demo-consultation-001",
        "demo-zonage-001",
        {
          Commentaire_Zonage: "Modification",
        },
      );

      expect(result.Zonage.ID_Zonage).toBe("demo-zonage-001");
    });

    it("supprime les espaces autour du commentaire", () => {
      const result = updateDemoConsultationZonage(
        "demo-consultation-001",
        "demo-zonage-001",
        {
          Commentaire_Zonage: "  Nouveau texte  ",
        },
      );

      expect(result.Commentaire_Zonage).toBe("Nouveau texte");
    });

    it("convertit un commentaire vide en null", () => {
      const result = updateDemoConsultationZonage(
        "demo-consultation-001",
        "demo-zonage-001",
        {
          Commentaire_Zonage: "   ",
        },
      );

      expect(result.Commentaire_Zonage).toBeNull();
    });

    it("refuse une association inexistante", () => {
      expect(() =>
        updateDemoConsultationZonage("inexistant", "demo-zonage-001", {
          Commentaire_Zonage: "Test",
        }),
      ).toThrow("Consultation zonage not found");
    });

    it("ne modifie pas les autres associations", () => {
      updateDemoConsultationZonage("demo-consultation-001", "demo-zonage-001", {
        Commentaire_Zonage: "Modification",
      });

      const other = getAll("T_Consultation_Zonages").find(
        (item) => item.ID_Consultation_Zonage === "demo-cz-002",
      );

      expect(other.Commentaire_Zonage).toBe("Tensions musculaires associées.");
    });
  });

  // --------------------------------------------------
  // DELETE
  // --------------------------------------------------

  describe("deleteDemoConsultationZonage", () => {
    it("supprime une association", () => {
      deleteDemoConsultationZonage("demo-consultation-001", "demo-zonage-001");

      expect(
        getAll("T_Consultation_Zonages").some(
          (item) => item.ID_Consultation_Zonage === "demo-cz-001",
        ),
      ).toBe(false);
    });

    it("ne supprime pas le zonage lui-même", () => {
      deleteDemoConsultationZonage("demo-consultation-001", "demo-zonage-001");

      expect(
        getAll("T_Zonages").some(
          (item) => item.ID_Zonage === "demo-zonage-001",
        ),
      ).toBe(true);
    });

    it("ne supprime pas les autres associations", () => {
      deleteDemoConsultationZonage("demo-consultation-001", "demo-zonage-001");

      expect(
        getAll("T_Consultation_Zonages").some(
          (item) => item.ID_Consultation_Zonage === "demo-cz-002",
        ),
      ).toBe(true);
    });

    it("refuse la suppression d'une association inexistante", () => {
      expect(() =>
        deleteDemoConsultationZonage("inexistant", "demo-zonage-001"),
      ).toThrow("Consultation zonage not found");
    });

    it("retourne null après suppression", () => {
      const result = deleteDemoConsultationZonage(
        "demo-consultation-001",
        "demo-zonage-001",
      );

      expect(result).toBeNull();
    });

    it("ne supprime qu'une seule association", () => {
      const before = getAll("T_Consultation_Zonages").length;

      deleteDemoConsultationZonage("demo-consultation-001", "demo-zonage-001");

      expect(getAll("T_Consultation_Zonages")).toHaveLength(before - 1);
    });
  });
});
