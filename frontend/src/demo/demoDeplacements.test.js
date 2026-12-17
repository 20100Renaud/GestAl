import { describe, it, expect, vi, beforeEach } from "vitest";

// --------------------------------------------------
// MOCKS
// --------------------------------------------------

const {
  mockGetAll,
  mockGetById,
  mockInsert,
  mockUpdate,
  mockRemove,
  mockGetDemoUser,
} = vi.hoisted(() => ({
  mockGetAll: vi.fn(),
  mockGetById: vi.fn(),
  mockInsert: vi.fn(),
  mockUpdate: vi.fn(),
  mockRemove: vi.fn(),
  mockGetDemoUser: vi.fn(),
}));

vi.mock("./demoSeed.js", () => ({
  getAll: mockGetAll,
  getById: mockGetById,
  insert: mockInsert,
  update: mockUpdate,
  remove: mockRemove,
}));

vi.mock("./demoAuth.js", () => ({
  getDemoUser: mockGetDemoUser,
}));

import {
  getDemoDeplacements,
  getDemoDeplacement,
  createDemoDeplacement,
  updateDemoDeplacement,
  deleteDemoDeplacement,
  copyDemoDeplacements,
} from "./demoDeplacements.js";

// --------------------------------------------------
// DONNEES DE TEST
// --------------------------------------------------

const USER_ID = "USER_1";
const OTHER_USER_ID = "USER_2";

const deplacements = [
  {
    ID_Deplacement: "DEP_1",
    ID_User: USER_ID,
    Annee_Deplacement: 2025,
    Denomination_Deplacement: "Paris",
    Montant_Deplacement: 150,
  },
  {
    ID_Deplacement: "DEP_2",
    ID_User: USER_ID,
    Annee_Deplacement: 2024,
    Denomination_Deplacement: "Lyon",
    Montant_Deplacement: 200,
  },
  {
    ID_Deplacement: "DEP_3",
    ID_User: OTHER_USER_ID,
    Annee_Deplacement: 2025,
    Denomination_Deplacement: "Marseille",
    Montant_Deplacement: 100,
  },
];

const prestations = [
  {
    ID_Prestation: "PREST_1",
    ID_Deplacement: "DEP_1",
  },
];

function mockDatabase() {
  mockGetAll.mockImplementation((table) => {
    if (table === "T_Deplacements") return [...deplacements];
    if (table === "T_Prestations") return [...prestations];
    return [];
  });

  mockGetById.mockImplementation((table, id) => {
    if (table !== "T_Deplacements") return null;

    return deplacements.find((d) => d.ID_Deplacement === id) ?? null;
  });

  mockInsert.mockImplementation((table, data) => ({
    ID_Deplacement: "DEP_NEW",
    ...data,
  }));

  mockUpdate.mockImplementation((table, id, data) => {
    const existing = deplacements.find((d) => d.ID_Deplacement === id);

    return { ...existing, ...data };
  });

  mockRemove.mockReturnValue(null);
}

// --------------------------------------------------
// INITIALISATION
// --------------------------------------------------

beforeEach(() => {
  vi.clearAllMocks();

  mockGetDemoUser.mockReturnValue({
    ID_User: USER_ID,
  });

  mockDatabase();
});

// --------------------------------------------------
// GET ALL
// --------------------------------------------------

describe("getDemoDeplacements", () => {
  it("retourne uniquement les déplacements de l'utilisateur connecté", () => {
    const result = getDemoDeplacements();

    expect(result).toHaveLength(2);

    expect(result.every((d) => d.ID_User === USER_ID)).toBe(true);
  });

  it("trie les déplacements par année décroissante", () => {
    const result = getDemoDeplacements();

    expect(result[0].Annee_Deplacement).toBe(2025);
    expect(result[1].Annee_Deplacement).toBe(2024);
  });

  it("ajoute le nombre de prestations associées", () => {
    const result = getDemoDeplacements();

    expect(result[0]._count.Prestations_Deplacement).toBe(1);
    expect(result[1]._count.Prestations_Deplacement).toBe(0);
  });

  it("convertit le montant en nombre", () => {
    mockGetAll.mockImplementation((table) => {
      if (table === "T_Deplacements") {
        return [
          {
            ...deplacements[0],
            Montant_Deplacement: "150",
          },
        ];
      }

      return [];
    });

    const result = getDemoDeplacements();

    expect(result[0].Montant_Deplacement).toBe(150);
    expect(typeof result[0].Montant_Deplacement).toBe("number");
  });

  it("lève une erreur si aucun utilisateur DEMO n'est connecté", () => {
    mockGetDemoUser.mockReturnValue(null);

    expect(() => getDemoDeplacements()).toThrow(
      "Utilisateur DEMO introuvable.",
    );
  });
});

// --------------------------------------------------
// GET BY ID
// --------------------------------------------------

describe("getDemoDeplacement", () => {
  it("retourne un déplacement appartenant à l'utilisateur", () => {
    const result = getDemoDeplacement("DEP_1");

    expect(result.ID_Deplacement).toBe("DEP_1");
    expect(result.Denomination_Deplacement).toBe("Paris");
    expect(result._count.Prestations_Deplacement).toBe(1);
  });

  it("refuse un déplacement appartenant à un autre utilisateur", () => {
    expect(() => getDemoDeplacement("DEP_3")).toThrow("Deplacement not found");
  });

  it("refuse un déplacement inexistant", () => {
    expect(() => getDemoDeplacement("UNKNOWN")).toThrow(
      "Deplacement not found",
    );
  });
});

// --------------------------------------------------
// CREATE
// --------------------------------------------------

describe("createDemoDeplacement", () => {
  it("crée un déplacement avec les bonnes données", () => {
    const result = createDemoDeplacement({
      Annee_Deplacement: 2026,
      Denomination_Deplacement: "Bordeaux",
      Montant_Deplacement: 250,
    });

    expect(mockInsert).toHaveBeenCalledWith("T_Deplacements", {
      ID_User: USER_ID,
      Annee_Deplacement: 2026,
      Denomination_Deplacement: "Bordeaux",
      Montant_Deplacement: 250,
    });

    expect(result.ID_Deplacement).toBe("DEP_NEW");
    expect(result._count.Prestations_Deplacement).toBe(0);
  });

  it("utilise l'année courante si aucune année n'est renseignée", () => {
    const currentYear = new Date().getFullYear();

    createDemoDeplacement({
      Denomination_Deplacement: "Nice",
      Montant_Deplacement: 100,
    });

    expect(mockInsert).toHaveBeenCalledWith(
      "T_Deplacements",
      expect.objectContaining({
        Annee_Deplacement: currentYear,
      }),
    );
  });

  it("utilise un montant de zéro si le montant est absent", () => {
    createDemoDeplacement({
      Annee_Deplacement: 2026,
      Denomination_Deplacement: "Nice",
    });

    expect(mockInsert).toHaveBeenCalledWith(
      "T_Deplacements",
      expect.objectContaining({
        Montant_Deplacement: 0,
      }),
    );
  });

  it("accepte une dénomination avec des espaces autour et les supprime", () => {
    createDemoDeplacement({
      Annee_Deplacement: 2026,
      Denomination_Deplacement: "  Paris  ",
      Montant_Deplacement: 100,
    });

    expect(mockInsert).toHaveBeenCalledWith(
      "T_Deplacements",
      expect.objectContaining({
        Denomination_Deplacement: "Paris",
      }),
    );
  });

  it.each([1999, 2101, "abc", 2025.5])(
    "refuse une année invalide : %s",
    (year) => {
      expect(() =>
        createDemoDeplacement({
          Annee_Deplacement: year,
          Denomination_Deplacement: "Paris",
        }),
      ).toThrow("Année invalide");
    },
  );

  it.each([-10, "abc", Infinity, NaN])(
    "refuse un montant invalide : %s",
    (amount) => {
      expect(() =>
        createDemoDeplacement({
          Annee_Deplacement: 2026,
          Denomination_Deplacement: "Paris",
          Montant_Deplacement: amount,
        }),
      ).toThrow("Invalid amount");
    },
  );

  it.each(["", "   ", null, undefined])(
    "refuse une dénomination invalide",
    (denomination) => {
      expect(() =>
        createDemoDeplacement({
          Annee_Deplacement: 2026,
          Denomination_Deplacement: denomination,
        }),
      ).toThrow("Year and denomination are required");
    },
  );
});

// --------------------------------------------------
// UPDATE
// --------------------------------------------------

describe("updateDemoDeplacement", () => {
  it("modifie un déplacement sans prestation associée", () => {
    const result = updateDemoDeplacement("DEP_2", {
      Annee_Deplacement: 2026,
      Denomination_Deplacement: "Lyon modifié",
      Montant_Deplacement: 300,
    });

    expect(mockUpdate).toHaveBeenCalledWith("T_Deplacements", "DEP_2", {
      Annee_Deplacement: 2026,
      Denomination_Deplacement: "Lyon modifié",
      Montant_Deplacement: 300,
    });

    expect(result.Denomination_Deplacement).toBe("Lyon modifié");
  });

  it("autorise la modification de la dénomination si une prestation existe", () => {
    updateDemoDeplacement("DEP_1", {
      Annee_Deplacement: 2025,
      Denomination_Deplacement: "Paris modifié",
      Montant_Deplacement: 150,
    });

    expect(mockUpdate).toHaveBeenCalledWith(
      "T_Deplacements",
      "DEP_1",
      expect.objectContaining({
        Denomination_Deplacement: "Paris modifié",
        Annee_Deplacement: 2025,
        Montant_Deplacement: 150,
      }),
    );
  });

  it("refuse de modifier l'année si une prestation est associée", () => {
    expect(() =>
      updateDemoDeplacement("DEP_1", {
        Annee_Deplacement: 2026,
        Denomination_Deplacement: "Paris",
        Montant_Deplacement: 150,
      }),
    ).toThrow(
      "Impossible de modifier l'année ou le montant de ce déplacement car il est associé à une ou plusieurs prestations.",
    );

    expect(mockUpdate).not.toHaveBeenCalled();
  });

  it("refuse de modifier le montant si une prestation est associée", () => {
    expect(() =>
      updateDemoDeplacement("DEP_1", {
        Annee_Deplacement: 2025,
        Denomination_Deplacement: "Paris",
        Montant_Deplacement: 200,
      }),
    ).toThrow(
      "Impossible de modifier l'année ou le montant de ce déplacement car il est associé à une ou plusieurs prestations.",
    );
  });

  it("refuse une année manquante", () => {
    expect(() =>
      updateDemoDeplacement("DEP_2", {
        Denomination_Deplacement: "Lyon",
        Montant_Deplacement: 200,
      }),
    ).toThrow("Year and denomination are required");
  });

  it("refuse une année invalide", () => {
    expect(() =>
      updateDemoDeplacement("DEP_2", {
        Annee_Deplacement: 2200,
        Denomination_Deplacement: "Lyon",
        Montant_Deplacement: 200,
      }),
    ).toThrow("Année invalide");
  });

  it("refuse un déplacement appartenant à un autre utilisateur", () => {
    expect(() =>
      updateDemoDeplacement("DEP_3", {
        Annee_Deplacement: 2026,
        Denomination_Deplacement: "Marseille",
        Montant_Deplacement: 100,
      }),
    ).toThrow("Deplacement not found");

    expect(mockUpdate).not.toHaveBeenCalled();
  });
});

// --------------------------------------------------
// DELETE
// --------------------------------------------------

describe("deleteDemoDeplacement", () => {
  it("supprime un déplacement sans prestation associée", () => {
    const result = deleteDemoDeplacement("DEP_2");

    expect(mockRemove).toHaveBeenCalledWith("T_Deplacements", "DEP_2");
    expect(result).toBeNull();
  });

  it("refuse de supprimer un déplacement associé à une prestation", () => {
    expect(() => deleteDemoDeplacement("DEP_1")).toThrow(
      "Impossible de supprimer ce déplacement car il est utilisé par une ou plusieurs prestations",
    );

    expect(mockRemove).not.toHaveBeenCalled();
  });

  it("refuse de supprimer un déplacement appartenant à un autre utilisateur", () => {
    expect(() => deleteDemoDeplacement("DEP_3")).toThrow(
      "Deplacement not found",
    );

    expect(mockRemove).not.toHaveBeenCalled();
  });

  it("refuse de supprimer un déplacement inexistant", () => {
    expect(() => deleteDemoDeplacement("UNKNOWN")).toThrow(
      "Deplacement not found",
    );
  });
});

// --------------------------------------------------
// COPY
// --------------------------------------------------

describe("copyDemoDeplacements", () => {
  it("copie des déplacements vers une nouvelle année", () => {
    const result = copyDemoDeplacements(2025, 2026, ["DEP_1"]);

    expect(mockInsert).toHaveBeenCalledWith("T_Deplacements", {
      ID_User: USER_ID,
      Annee_Deplacement: 2026,
      Denomination_Deplacement: "Paris",
      Montant_Deplacement: 150,
    });

    expect(result).toEqual({
      message: "1 déplacement(s) copié(s) avec succès",
      count: 1,
      targetYear: 2026,
    });
  });

  it("copie plusieurs déplacements", () => {
    // Ajout d'un deuxième déplacement à l'année source.
    const secondDeplacement = {
      ...deplacements[1],
      ID_Deplacement: "DEP_4",
      Annee_Deplacement: 2025,
    };

    mockGetAll.mockImplementation((table) => {
      if (table === "T_Deplacements") {
        return [...deplacements, secondDeplacement];
      }

      return [];
    });

    const result = copyDemoDeplacements(2025, 2026, ["DEP_1", "DEP_4"]);

    expect(result.count).toBe(2);
    expect(mockInsert).toHaveBeenCalledTimes(2);
  });

  it("refuse de copier vers la même année", () => {
    expect(() => copyDemoDeplacements(2025, 2025, ["DEP_1"])).toThrow(
      "Les années source et destination doivent être différentes",
    );
  });

  it("refuse une liste vide", () => {
    expect(() => copyDemoDeplacements(2025, 2026, [])).toThrow(
      "Veuillez sélectionner au moins un déplacement valide",
    );
  });

  it("refuse une liste contenant des identifiants invalides", () => {
    expect(() => copyDemoDeplacements(2025, 2026, ["DEP_1", ""])).toThrow(
      "Veuillez sélectionner au moins un déplacement valide",
    );
  });

  it("refuse les identifiants dupliqués", () => {
    expect(() => copyDemoDeplacements(2025, 2026, ["DEP_1", "DEP_1"])).toThrow(
      "Veuillez sélectionner au moins un déplacement valide",
    );
  });

  it("refuse un déplacement qui n'appartient pas à l'utilisateur", () => {
    expect(() => copyDemoDeplacements(2025, 2026, ["DEP_3"])).toThrow(
      "Un ou plusieurs déplacements sélectionnés sont introuvables",
    );
  });

  it("refuse une année destination contenant déjà des déplacements", () => {
    expect(() => copyDemoDeplacements(2025, 2024, ["DEP_1"])).toThrow(
      "Des déplacements existent déjà pour cette année",
    );
  });

  it("refuse une année source invalide", () => {
    expect(() => copyDemoDeplacements(1990, 2026, ["DEP_1"])).toThrow(
      "Année invalide",
    );
  });

  it("refuse une année destination invalide", () => {
    expect(() => copyDemoDeplacements(2025, 2200, ["DEP_1"])).toThrow(
      "Année invalide",
    );
  });
});
