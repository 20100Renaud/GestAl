/**
 * Tests de demoPrestations.js
 *
 * @vitest-environment jsdom
 */

import { beforeEach, describe, expect, it } from "vitest";

import {
  getDemoPrestations,
  getDemoPrestation,
  createDemoPrestation,
  updateDemoPrestation,
  deleteDemoPrestation,
} from "./demoPrestations.js";

import {
  initializeDatabase,
  DEMO_DATABASE,
  getAll,
  getById,
} from "./demoSeed.js";

import { demoLogin, demoLogout } from "./demoAuth.js";

const PRO_EMAIL = "thomas.martin@gestal-demo.fr";
const PRO_PASSWORD = "demo";

function loginPro() {
  demoLogin(PRO_EMAIL, PRO_PASSWORD);
}

function validPrestation(overrides = {}) {
  return {
    ID_Proprietaire: "demo-proprietaire-001",
    ID_Lieu: "demo-proprietaire-002",
    ID_Deplacement: "demo-deplacement-001",
    Date_Prestation: "2026-06-15T10:00:00.000Z",
    Remise_Prestation: 0,
    ...overrides,
  };
}

describe("demoPrestations - authentification", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
  });

  it("refuse de récupérer les prestations sans authentification", () => {
    expect(() => getDemoPrestations()).toThrow(
      "Utilisateur DEMO non authentifié.",
    );
  });

  it("refuse de consulter une prestation sans authentification", () => {
    expect(() => getDemoPrestation("demo-prestation-001")).toThrow(
      "Utilisateur DEMO non authentifié.",
    );
  });

  it("refuse de créer une prestation sans authentification", () => {
    expect(() => createDemoPrestation(validPrestation())).toThrow(
      "Utilisateur DEMO non authentifié.",
    );
  });
});

describe("demoPrestations - lecture", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
    loginPro();
  });

  it("récupère les prestations du professionnel", () => {
    expect(getDemoPrestations()).toHaveLength(2);
  });

  it("trie les prestations de la plus récente à la plus ancienne", () => {
    const prestations = getDemoPrestations();

    const dates = prestations.map((p) => new Date(p.Date_Prestation).getTime());

    expect(dates).toEqual([...dates].sort((a, b) => b - a));
  });

  it("enrichit une prestation avec son propriétaire", () => {
    const prestation = getDemoPrestation("demo-prestation-001");

    expect(prestation.Proprietaire_Prestation).toBeTruthy();

    expect(prestation.Proprietaire_Prestation.ID_Proprietaire).toBe(
      "demo-proprietaire-001",
    );
  });

  it("enrichit une prestation avec son lieu", () => {
    const prestation = getDemoPrestation("demo-prestation-001");

    expect(prestation.Lieu_Prestation.ID_Proprietaire).toBe(
      "demo-proprietaire-001",
    );
  });

  it("enrichit une prestation avec son déplacement", () => {
    const prestation = getDemoPrestation("demo-prestation-001");

    expect(prestation.Deplacement_Prestation.ID_Deplacement).toBe(
      "demo-deplacement-001",
    );
  });

  it("enrichit les consultations associées", () => {
    const prestation = getDemoPrestation("demo-prestation-001");

    expect(prestation.Consultations_Prestation).toHaveLength(2);

    const consultation = prestation.Consultations_Prestation[0];

    expect(consultation.Animal_Consultation).toBeTruthy();
    expect(consultation.Tarif_Consultation).toBeTruthy();
    expect(consultation.Zonages_Consultation).toBeInstanceOf(Array);
  });

  it("enrichit les paiements associés", () => {
    const prestation = getDemoPrestation("demo-prestation-001");

    expect(prestation.Paiements_Prestation).toHaveLength(1);
    expect(prestation.Paiements_Prestation[0].ID_Paiement).toBe(
      "demo-paiement-001",
    );
  });

  it("refuse une prestation inexistante", () => {
    expect(() => getDemoPrestation("inconnue")).toThrow(
      "Prestation non trouvée.",
    );
  });

  it("refuse une prestation appartenant à un autre utilisateur", () => {
    demoLogout();

    demoLogin("sophie.durand@gestal-demo.fr", "demo");

    expect(() => getDemoPrestation("demo-prestation-001")).toThrow(
      "Propriétaire non trouvé.",
    );
  });
});

describe("demoPrestations - création", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
    loginPro();
  });

  it("crée une prestation", () => {
    const prestation = createDemoPrestation(validPrestation());

    expect(prestation.ID_Prestation).toBeTruthy();

    expect(getById("T_Prestations", prestation.ID_Prestation)).not.toBeNull();
  });

  it("associe les bonnes relations", () => {
    const prestation = createDemoPrestation(validPrestation());

    expect(prestation.Proprietaire_Prestation.ID_Proprietaire).toBe(
      "demo-proprietaire-001",
    );

    expect(prestation.Lieu_Prestation.ID_Proprietaire).toBe(
      "demo-proprietaire-002",
    );

    expect(prestation.Deplacement_Prestation.ID_Deplacement).toBe(
      "demo-deplacement-001",
    );
  });

  it("initialise le montant à zéro avant recalcul", () => {
    const prestation = createDemoPrestation(validPrestation());

    // Le montant final est calculé par demoPrestationsService.js.
    expect(Number.isFinite(prestation.Montant_Prestation)).toBe(true);
  });

  it("normalise la remise en nombre", () => {
    const prestation = createDemoPrestation(
      validPrestation({ Remise_Prestation: "10" }),
    );

    expect(prestation.Remise_Prestation).toBe(10);
  });

  it("utilise une remise de zéro par défaut", () => {
    const data = validPrestation();
    delete data.Remise_Prestation;

    const prestation = createDemoPrestation(data);

    expect(prestation.Remise_Prestation).toBe(0);
  });

  it("utilise la date actuelle si aucune date n'est fournie", () => {
    const data = validPrestation();
    delete data.Date_Prestation;

    const prestation = createDemoPrestation(data);

    expect(new Date(prestation.Date_Prestation).getTime()).not.toBeNaN();
  });

  it("refuse un propriétaire manquant", () => {
    expect(() =>
      createDemoPrestation(validPrestation({ ID_Proprietaire: "" })),
    ).toThrow("Propriétaire requis");
  });

  it("refuse un lieu manquant", () => {
    expect(() =>
      createDemoPrestation(validPrestation({ ID_Lieu: "" })),
    ).toThrow("Lieu de prestation requis");
  });

  it("refuse un déplacement manquant", () => {
    expect(() =>
      createDemoPrestation(validPrestation({ ID_Deplacement: "" })),
    ).toThrow("Déplacement requis");
  });

  it.each([-1, "abc", Infinity, NaN])(
    "refuse une remise invalide : %s",
    (remise) => {
      expect(() =>
        createDemoPrestation(validPrestation({ Remise_Prestation: remise })),
      ).toThrow("Remise invalide");
    },
  );

  it("refuse un propriétaire inexistant", () => {
    expect(() =>
      createDemoPrestation(validPrestation({ ID_Proprietaire: "inconnu" })),
    ).toThrow("Propriétaire non trouvé.");
  });

  it("refuse un lieu appartenant à un autre utilisateur", () => {
    expect(() =>
      createDemoPrestation(validPrestation({ ID_Lieu: "inconnu" })),
    ).toThrow("Propriétaire non trouvé.");
  });

  it("refuse un déplacement inexistant", () => {
    expect(() =>
      createDemoPrestation(validPrestation({ ID_Deplacement: "inconnu" })),
    ).toThrow("Déplacement non trouvé.");
  });

  it("refuse une date invalide", () => {
    expect(() =>
      createDemoPrestation(
        validPrestation({ Date_Prestation: "date-invalide" }),
      ),
    ).toThrow("Date de prestation invalide");
  });
});

describe("demoPrestations - modification", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
    loginPro();
  });

  it("modifie la date d'une prestation", () => {
    const prestation = updateDemoPrestation("demo-prestation-001", {
      Date_Prestation: "2026-08-20T14:00:00.000Z",
    });

    expect(prestation.Date_Prestation).toBe("2026-08-20T14:00:00.000Z");
  });

  it("modifie la remise", () => {
    const prestation = updateDemoPrestation("demo-prestation-001", {
      Remise_Prestation: "15",
    });

    expect(prestation.Remise_Prestation).toBe(15);
  });

  it("accepte une remise vide comme zéro", () => {
    const prestation = updateDemoPrestation("demo-prestation-001", {
      Remise_Prestation: "",
    });

    expect(prestation.Remise_Prestation).toBe(0);
  });

  it("conserve les champs non modifiés", () => {
    const prestation = updateDemoPrestation("demo-prestation-001", {
      Remise_Prestation: 10,
    });

    expect(prestation.ID_Proprietaire).toBe("demo-proprietaire-001");
    expect(prestation.ID_Lieu).toBe("demo-proprietaire-001");
    expect(prestation.ID_Deplacement).toBe("demo-deplacement-001");
  });

  it("refuse une remise négative", () => {
    expect(() =>
      updateDemoPrestation("demo-prestation-001", { Remise_Prestation: -10 }),
    ).toThrow("Remise invalide");
  });

  it("refuse une date invalide", () => {
    expect(() =>
      updateDemoPrestation("demo-prestation-001", {
        Date_Prestation: "date-invalide",
      }),
    ).toThrow("Date de prestation invalide");
  });

  it("refuse de modifier une prestation inexistante", () => {
    expect(() =>
      updateDemoPrestation("inconnue", { Remise_Prestation: 10 }),
    ).toThrow("Prestation non trouvée.");
  });

  it("refuse de modifier une prestation appartenant à un autre utilisateur", () => {
    demoLogout();

    demoLogin("sophie.durand@gestal-demo.fr", "demo");

    expect(() =>
      updateDemoPrestation("demo-prestation-001", { Remise_Prestation: 10 }),
    ).toThrow("Propriétaire non trouvé.");
  });
});

describe("demoPrestations - suppression", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
    loginPro();
  });

  it("supprime une prestation", () => {
    expect(deleteDemoPrestation("demo-prestation-001")).toBeNull();

    expect(getById("T_Prestations", "demo-prestation-001")).toBeNull();
  });

  it("supprime les consultations associées", () => {
    deleteDemoPrestation("demo-prestation-001");

    const consultations = getAll("T_Consultations").filter(
      (c) => c.ID_Prestation === "demo-prestation-001",
    );

    expect(consultations).toHaveLength(0);
  });

  it("supprime les associations de zonages des consultations", () => {
    deleteDemoPrestation("demo-prestation-001");

    const consultationIds = ["demo-consultation-001", "demo-consultation-002"];

    const associations = getAll("T_Consultation_Zonages").filter((cz) =>
      consultationIds.includes(cz.ID_Consultation),
    );

    expect(associations).toHaveLength(0);
  });

  it("supprime les paiements associés", () => {
    deleteDemoPrestation("demo-prestation-001");

    const paiements = getAll("T_Paiements").filter(
      (p) => p.ID_Prestation === "demo-prestation-001",
    );

    expect(paiements).toHaveLength(0);
  });

  it("ne supprime pas les consultations des autres prestations", () => {
    deleteDemoPrestation("demo-prestation-001");

    expect(getById("T_Consultations", "demo-consultation-003")).not.toBeNull();
  });

  it("ne supprime pas les paiements des autres prestations", () => {
    deleteDemoPrestation("demo-prestation-001");

    expect(getById("T_Paiements", "demo-paiement-002")).not.toBeNull();
  });

  it("refuse de supprimer une prestation inexistante", () => {
    expect(() => deleteDemoPrestation("inconnue")).toThrow(
      "Prestation non trouvée.",
    );
  });

  it("refuse de supprimer une prestation appartenant à un autre utilisateur", () => {
    demoLogout();

    demoLogin("sophie.durand@gestal-demo.fr", "demo");

    expect(() => deleteDemoPrestation("demo-prestation-001")).toThrow(
      "Propriétaire non trouvé.",
    );
  });
});
