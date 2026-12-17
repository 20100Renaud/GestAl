import { beforeEach, describe, expect, it } from "vitest";

import {
  DEMO_DATABASE,
  resetDemoApplication,
  getAll,
  getById,
} from "./demoSeed.js";

import {
  getDemoConsultations,
  getDemoConsultation,
  createDemoConsultation,
  updateDemoConsultation,
  deleteDemoConsultation,
} from "./demoConsultations.js";

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

function getConsultationData(overrides = {}) {
  return {
    ID_Prestation: "demo-prestation-001",
    ID_Animal: "demo-animal-001",
    ID_Tarif: "demo-tarif-001",
    Quantite_Consultation: 1,
    Motif_Consultation: "Nouvelle consultation",
    Description_Consultation: "Description du bilan",
    Commentaire_Consultation: "Commentaire de test",
    Preconisation_Consultation: "Repos pendant 48 heures",
    ...overrides,
  };
}

function getAmount(id) {
  return getById("T_Prestations", id).Montant_Prestation;
}

// --------------------------------------------------
// SETUP
// --------------------------------------------------

beforeEach(() => {
  resetDemoApplication(DEMO_DATABASE);
});

// ==================================================
// LECTURE
// ==================================================

describe("getDemoConsultations", () => {
  it("retourne toutes les consultations", () => {
    const consultations = getDemoConsultations();

    expect(consultations).toHaveLength(3);
  });

  it("retourne les consultations enrichies", () => {
    const consultation = getDemoConsultations()[0];

    expect(consultation).toHaveProperty("Prestation_Consultation");
    expect(consultation).toHaveProperty("Animal_Consultation");
    expect(consultation).toHaveProperty("Tarif_Consultation");
    expect(consultation).toHaveProperty("Zonages_Consultation");
  });

  it("enrichit les informations de l'animal", () => {
    const consultation = getDemoConsultation("demo-consultation-001");

    expect(consultation.Animal_Consultation.Nom_Animal).toBe("Bella");
    expect(
      consultation.Animal_Consultation.Proprietaire_Animal.Nom_Proprietaire,
    ).toBe("DURAND");
  });

  it("enrichit les informations de la prestation", () => {
    const consultation = getDemoConsultation("demo-consultation-001");

    expect(
      consultation.Prestation_Consultation.Proprietaire_Prestation
        .Nom_Proprietaire,
    ).toBe("DURAND");

    expect(consultation.Prestation_Consultation.Lieu_Prestation).toBeTruthy();

    expect(
      consultation.Prestation_Consultation.Deplacement_Prestation,
    ).toBeTruthy();
  });

  it("enrichit le tarif", () => {
    const consultation = getDemoConsultation("demo-consultation-001");

    expect(consultation.Tarif_Consultation.Montant_Tarif).toBe(75);
  });

  it("enrichit les zonages associés", () => {
    const consultation = getDemoConsultation("demo-consultation-001");

    expect(consultation.Zonages_Consultation).toHaveLength(3);

    expect(consultation.Zonages_Consultation[0].Zonage).toBeTruthy();
  });

  it("retourne un tableau vide si aucun zonage n'est associé", () => {
    const consultation = getDemoConsultation("demo-consultation-002");

    expect(consultation.Zonages_Consultation).toEqual([]);
  });

  it("trie les consultations par date de prestation décroissante", () => {
    const consultations = getDemoConsultations();

    const dates = consultations.map((c) =>
      new Date(c.Prestation_Consultation.Date_Prestation).getTime(),
    );

    expect(dates).toEqual([...dates].sort((a, b) => b - a));
  });
});

describe("getDemoConsultation", () => {
  it("retourne une consultation par son identifiant", () => {
    const consultation = getDemoConsultation("demo-consultation-001");

    expect(consultation.ID_Consultation).toBe("demo-consultation-001");
  });

  it("lève une erreur si la consultation est inexistante", () => {
    expect(() => getDemoConsultation("inconnu")).toThrow(
      "Consultation non trouvée",
    );
  });

  it("accepte un identifiant numérique converti en chaîne", () => {
    expect(() => getDemoConsultation(123)).toThrow("Consultation non trouvée");
  });
});

// ==================================================
// VALIDATION ET CRÉATION
// ==================================================

describe("createDemoConsultation", () => {
  it("crée une consultation", () => {
    const consultation = createDemoConsultation(getConsultationData());

    expect(consultation.ID_Consultation).toBeTruthy();

    expect(
      getAll("T_Consultations").some(
        (c) => c.ID_Consultation === consultation.ID_Consultation,
      ),
    ).toBe(true);
  });

  it("enregistre les relations", () => {
    const consultation = createDemoConsultation(getConsultationData());

    expect(consultation.ID_Prestation).toBe("demo-prestation-001");
    expect(consultation.ID_Animal).toBe("demo-animal-001");
    expect(consultation.ID_Tarif).toBe("demo-tarif-001");
  });

  it("utilise une quantité par défaut de 1", () => {
    const consultation = createDemoConsultation(
      getConsultationData({
        Quantite_Consultation: undefined,
      }),
    );

    expect(consultation.Quantite_Consultation).toBe(1);
  });

  it("convertit une quantité numérique en nombre", () => {
    const consultation = createDemoConsultation(
      getConsultationData({
        Quantite_Consultation: "2",
      }),
    );

    expect(consultation.Quantite_Consultation).toBe(2);
  });

  it("supprime les espaces autour du motif", () => {
    const consultation = createDemoConsultation(
      getConsultationData({
        Motif_Consultation: "  Bilan général  ",
      }),
    );

    expect(consultation.Motif_Consultation).toBe("Bilan général");
  });

  it("supprime les espaces autour de la description", () => {
    const consultation = createDemoConsultation(
      getConsultationData({
        Description_Consultation: "  Description test  ",
      }),
    );

    expect(consultation.Description_Consultation).toBe("Description test");
  });

  it("convertit une préconisation vide en null", () => {
    const consultation = createDemoConsultation(
      getConsultationData({
        Preconisation_Consultation: "   ",
      }),
    );

    expect(consultation.Preconisation_Consultation).toBeNull();
  });

  it("convertit un commentaire vide en null", () => {
    const consultation = createDemoConsultation(
      getConsultationData({
        Commentaire_Consultation: "   ",
      }),
    );

    expect(consultation.Commentaire_Consultation).toBeNull();
  });

  it("accepte une préconisation absente", () => {
    const data = getConsultationData();
    delete data.Preconisation_Consultation;

    const consultation = createDemoConsultation(data);

    expect(consultation.Preconisation_Consultation).toBeNull();
  });

  it("accepte un commentaire absent", () => {
    const data = getConsultationData();
    delete data.Commentaire_Consultation;

    const consultation = createDemoConsultation(data);

    expect(consultation.Commentaire_Consultation).toBeNull();
  });

  it("refuse une prestation absente", () => {
    expect(() =>
      createDemoConsultation(getConsultationData({ ID_Prestation: "" })),
    ).toThrow("Prestation, Animal, Tarif et Description");
  });

  it("refuse un animal absent", () => {
    expect(() =>
      createDemoConsultation(getConsultationData({ ID_Animal: "" })),
    ).toThrow();
  });

  it("refuse un tarif absent", () => {
    expect(() =>
      createDemoConsultation(getConsultationData({ ID_Tarif: "" })),
    ).toThrow();
  });

  it("refuse un motif absent", () => {
    expect(() =>
      createDemoConsultation(getConsultationData({ Motif_Consultation: "" })),
    ).toThrow();
  });

  it("refuse une description absente", () => {
    expect(() =>
      createDemoConsultation(
        getConsultationData({ Description_Consultation: "" }),
      ),
    ).toThrow();
  });

  it("refuse une prestation inexistante", () => {
    expect(() =>
      createDemoConsultation(getConsultationData({ ID_Prestation: "inconnu" })),
    ).toThrow("Prestation non trouvée");
  });

  it("refuse un animal inexistant", () => {
    expect(() =>
      createDemoConsultation(getConsultationData({ ID_Animal: "inconnu" })),
    ).toThrow("Animal non trouvé");
  });

  it("refuse un tarif inexistant", () => {
    expect(() =>
      createDemoConsultation(getConsultationData({ ID_Tarif: "inconnu" })),
    ).toThrow("Tarif non trouvé");
  });

  it("refuse un animal appartenant à un autre propriétaire", () => {
    expect(() =>
      createDemoConsultation(
        getConsultationData({
          ID_Prestation: "demo-prestation-001",
          ID_Animal: "demo-animal-003",
        }),
      ),
    ).toThrow("L'animal ne peut pas être associé");
  });

  it.each([0, -1, "abc", NaN, Infinity])(
    "refuse une quantité invalide : %s",
    (quantite) => {
      expect(() =>
        createDemoConsultation(
          getConsultationData({
            Quantite_Consultation: quantite,
          }),
        ),
      ).toThrow("Quantité invalide");
    },
  );

  it("recalcule le montant de la prestation après création", () => {
    const initialAmount = getAmount("demo-prestation-001");

    createDemoConsultation(getConsultationData());

    const newAmount = getAmount("demo-prestation-001");

    expect(newAmount).not.toBe(initialAmount);
  });
});

// ==================================================
// MODIFICATION
// ==================================================

describe("updateDemoConsultation", () => {
  it("modifie une consultation", () => {
    const consultation = updateDemoConsultation("demo-consultation-001", {
      Motif_Consultation: "Motif modifié",
    });

    expect(consultation.Motif_Consultation).toBe("Motif modifié");
  });

  it("conserve les champs non modifiés", () => {
    const original = getById("T_Consultations", "demo-consultation-001");

    const consultation = updateDemoConsultation("demo-consultation-001", {
      Motif_Consultation: "Nouveau motif",
    });

    expect(consultation.Description_Consultation).toBe(
      original.Description_Consultation,
    );
  });

  it("accepte une modification partielle", () => {
    const consultation = updateDemoConsultation("demo-consultation-001", {
      Commentaire_Consultation: "Nouveau commentaire",
    });

    expect(consultation.Commentaire_Consultation).toBe("Nouveau commentaire");
  });

  it("refuse une consultation inexistante", () => {
    expect(() =>
      updateDemoConsultation("inconnu", {
        Motif_Consultation: "Test",
      }),
    ).toThrow("Consultation non trouvée");
  });

  it("refuse un identifiant de prestation vide", () => {
    expect(() =>
      updateDemoConsultation("demo-consultation-001", {
        ID_Prestation: "",
      }),
    ).toThrow("Prestation non valide");
  });

  it("refuse un identifiant d'animal vide", () => {
    expect(() =>
      updateDemoConsultation("demo-consultation-001", {
        ID_Animal: "",
      }),
    ).toThrow("Animal non valide");
  });

  it("refuse un identifiant de tarif vide", () => {
    expect(() =>
      updateDemoConsultation("demo-consultation-001", {
        ID_Tarif: "",
      }),
    ).toThrow("Tarif non valide");
  });

  it("refuse un motif vide", () => {
    expect(() =>
      updateDemoConsultation("demo-consultation-001", {
        Motif_Consultation: " ",
      }),
    ).toThrow("Motif non valide");
  });

  it("refuse une description vide", () => {
    expect(() =>
      updateDemoConsultation("demo-consultation-001", {
        Description_Consultation: " ",
      }),
    ).toThrow("Description non valide");
  });

  it("refuse une date d'édition invalide", () => {
    expect(() =>
      updateDemoConsultation("demo-consultation-001", {
        Date_Edition_Consultation: "date invalide",
      }),
    ).toThrow("Date d'édition invalide");
  });

  it("accepte une date d'édition nulle", () => {
    const consultation = updateDemoConsultation("demo-consultation-001", {
      Date_Edition_Consultation: null,
    });

    expect(consultation.Date_Edition_Consultation).toBeNull();
  });

  it("accepte une date d'édition valide", () => {
    const consultation = updateDemoConsultation("demo-consultation-001", {
      Date_Edition_Consultation: "2026-03-01T10:00:00.000Z",
    });

    expect(new Date(consultation.Date_Edition_Consultation).toISOString()).toBe(
      "2026-03-01T10:00:00.000Z",
    );
  });

  it("recalcule le montant après modification de la quantité", () => {
    const initialAmount = getAmount("demo-prestation-001");

    updateDemoConsultation("demo-consultation-001", {
      Quantite_Consultation: 3,
    });

    expect(getAmount("demo-prestation-001")).not.toBe(initialAmount);
  });

  it("recalcule les deux prestations si la prestation change", () => {
    const oldAmount = getAmount("demo-prestation-002");
    const newAmount = getAmount("demo-prestation-001");

    updateDemoConsultation("demo-consultation-003", {
      ID_Prestation: "demo-prestation-001",
      ID_Animal: "demo-animal-001",
    });

    expect(getAmount("demo-prestation-002")).not.toBe(oldAmount);
    expect(getAmount("demo-prestation-001")).not.toBe(newAmount);
  });

  it("refuse une nouvelle association animal/prestation incohérente", () => {
    expect(() =>
      updateDemoConsultation("demo-consultation-001", {
        ID_Animal: "demo-animal-003",
      }),
    ).toThrow("L'animal ne peut pas être associé");
  });

  it("conserve l'identifiant de la consultation", () => {
    const consultation = updateDemoConsultation("demo-consultation-001", {
      Motif_Consultation: "Modification",
    });

    expect(consultation.ID_Consultation).toBe("demo-consultation-001");
  });
});

// ==================================================
// SUPPRESSION
// ==================================================

describe("deleteDemoConsultation", () => {
  it("supprime une consultation", () => {
    deleteDemoConsultation("demo-consultation-002");

    expect(getById("T_Consultations", "demo-consultation-002")).toBeNull();
  });

  it("supprime les associations de zonages", () => {
    deleteDemoConsultation("demo-consultation-001");

    const associations = getAll("T_Consultation_Zonages").filter(
      (association) => association.ID_Consultation === "demo-consultation-001",
    );

    expect(associations).toHaveLength(0);
  });

  it("ne supprime pas les zonages eux-mêmes", () => {
    const initialCount = getAll("T_Zonages").length;

    deleteDemoConsultation("demo-consultation-001");

    expect(getAll("T_Zonages")).toHaveLength(initialCount);
  });

  it("ne supprime pas les autres consultations", () => {
    deleteDemoConsultation("demo-consultation-001");

    expect(getAll("T_Consultations")).toHaveLength(2);
  });

  it("refuse la suppression d'une consultation inexistante", () => {
    expect(() => deleteDemoConsultation("inconnu")).toThrow(
      "Consultation non trouvée",
    );
  });

  it("recalcule le montant de la prestation après suppression", () => {
    const initialAmount = getAmount("demo-prestation-001");

    deleteDemoConsultation("demo-consultation-001");

    expect(getAmount("demo-prestation-001")).not.toBe(initialAmount);
  });

  it("retourne null après suppression", () => {
    expect(deleteDemoConsultation("demo-consultation-002")).toBeNull();
  });
});
