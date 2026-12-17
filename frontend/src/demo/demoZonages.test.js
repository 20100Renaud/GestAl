import { describe, it, expect, beforeEach, vi } from "vitest";

import {
  getDemoZonages,
  getDemoZonage,
  createDemoZonage,
  updateDemoZonage,
  deleteDemoZonage,
} from "./demoZonages.js";

import * as demoApi from "./demoApi.js";

// --------------------------------------------------
// MOCKS
// --------------------------------------------------

vi.mock("./demoApi.js", () => ({
  demoGetAll: vi.fn(),
  demoGetById: vi.fn(),
  demoCreate: vi.fn(),
  demoUpdate: vi.fn(),
  demoDelete: vi.fn(),
  demoFind: vi.fn(),
}));

// --------------------------------------------------
// DONNÉES DE TEST
// --------------------------------------------------

const zonageId = "zonage-1";
const otherZonageId = "zonage-2";

const createZonage = (overrides = {}) => ({
  ID_Zonage: zonageId,
  Nom_Zonage: "Dos",
  Position_Zonage: "Gauche",
  Orientation_Zonage: "Face",
  Technique_Zonage: "Palpation",
  ...overrides,
});

const validZonageData = {
  Nom_Zonage: "Dos",
  Position_Zonage: "Gauche",
  Orientation_Zonage: "Face",
  Technique_Zonage: "Palpation",
};

// --------------------------------------------------
// SETUP
// --------------------------------------------------

beforeEach(() => {
  vi.clearAllMocks();

  demoApi.demoGetAll.mockReturnValue([]);
  demoApi.demoGetById.mockReturnValue(null);
  demoApi.demoFind.mockReturnValue([]);

  demoApi.demoCreate.mockImplementation((table, data) => ({
    ID_Zonage: "new-zonage",
    ...data,
  }));

  demoApi.demoUpdate.mockImplementation((table, id, data) => ({
    ...createZonage({ ID_Zonage: id }),
    ...data,
  }));

  demoApi.demoDelete.mockReturnValue(null);
});

// --------------------------------------------------
// GET ALL
// --------------------------------------------------

describe("getDemoZonages", () => {
  it("retourne tous les zonages", () => {
    demoApi.demoGetAll.mockReturnValue([
      createZonage(),
      createZonage({
        ID_Zonage: otherZonageId,
        Nom_Zonage: "Ventre",
      }),
    ]);

    const result = getDemoZonages();

    expect(result).toHaveLength(2);
    expect(demoApi.demoGetAll).toHaveBeenCalledWith("T_Zonages");
  });

  it("ajoute le nombre d'associations à chaque zonage", () => {
    demoApi.demoGetAll.mockReturnValue([
      createZonage(),
      createZonage({
        ID_Zonage: otherZonageId,
        Nom_Zonage: "Ventre",
      }),
    ]);

    demoApi.demoFind.mockImplementation((table, predicate) => {
      const associations = [
        { ID_Zonage: zonageId },
        { ID_Zonage: zonageId },
        { ID_Zonage: otherZonageId },
      ];

      return associations.filter(predicate);
    });

    const result = getDemoZonages();

    const dos = result.find((z) => z.ID_Zonage === zonageId);
    const ventre = result.find((z) => z.ID_Zonage === otherZonageId);

    expect(dos.nombreAssociations).toBe(2);
    expect(ventre.nombreAssociations).toBe(1);
  });

  it("trie par technique puis par nom", () => {
    demoApi.demoGetAll.mockReturnValue([
      createZonage({
        ID_Zonage: "3",
        Technique_Zonage: "Massage",
        Nom_Zonage: "Ventre",
      }),
      createZonage({
        ID_Zonage: "2",
        Technique_Zonage: "Palpation",
        Nom_Zonage: "Zonage B",
      }),
      createZonage({
        ID_Zonage: "1",
        Technique_Zonage: "Palpation",
        Nom_Zonage: "Zonage A",
      }),
    ]);

    const result = getDemoZonages();

    expect(result.map((z) => z.ID_Zonage)).toEqual(["3", "1", "2"]);
  });

  it("retourne zéro association sans consultation associée", () => {
    demoApi.demoGetAll.mockReturnValue([createZonage()]);
    demoApi.demoFind.mockReturnValue([]);

    const result = getDemoZonages();

    expect(result[0].nombreAssociations).toBe(0);
  });

  it("retourne une liste vide sans zonage", () => {
    expect(getDemoZonages()).toEqual([]);
  });
});

// --------------------------------------------------
// GET BY ID
// --------------------------------------------------

describe("getDemoZonage", () => {
  it("retourne un zonage existant", () => {
    const zonage = createZonage();

    demoApi.demoGetById.mockReturnValue(zonage);

    expect(getDemoZonage(zonageId)).toEqual(zonage);

    expect(demoApi.demoGetById).toHaveBeenCalledWith("T_Zonages", zonageId);
  });

  it("refuse un zonage inexistant", () => {
    demoApi.demoGetById.mockReturnValue(null);

    expect(() => getDemoZonage(zonageId)).toThrow("Zonage non trouvé");
  });
});

// --------------------------------------------------
// CREATE
// --------------------------------------------------

describe("createDemoZonage", () => {
  it("crée un zonage valide", () => {
    const result = createDemoZonage(validZonageData);

    expect(demoApi.demoCreate).toHaveBeenCalledWith(
      "T_Zonages",
      validZonageData,
    );

    expect(result.ID_Zonage).toBe("new-zonage");
  });

  it("supprime les espaces inutiles des champs texte", () => {
    createDemoZonage({
      Nom_Zonage: " Dos ",
      Position_Zonage: " Gauche ",
      Orientation_Zonage: " Face ",
      Technique_Zonage: " Palpation ",
    });

    expect(demoApi.demoCreate).toHaveBeenCalledWith(
      "T_Zonages",
      validZonageData,
    );
  });

  it("utilise une chaîne vide pour une position absente", () => {
    createDemoZonage({
      Nom_Zonage: "Dos",
      Technique_Zonage: "Palpation",
    });

    expect(demoApi.demoCreate).toHaveBeenCalledWith(
      "T_Zonages",
      expect.objectContaining({
        Position_Zonage: "",
        Orientation_Zonage: "",
      }),
    );
  });

  it("refuse un nom absent", () => {
    expect(() =>
      createDemoZonage({
        ...validZonageData,
        Nom_Zonage: "",
      }),
    ).toThrow("Nom de zonage est manquant");
  });

  it("refuse un nom non textuel", () => {
    expect(() =>
      createDemoZonage({
        ...validZonageData,
        Nom_Zonage: 123,
      }),
    ).toThrow("Nom de zonage est manquant");
  });

  it("refuse une technique absente", () => {
    expect(() =>
      createDemoZonage({
        ...validZonageData,
        Technique_Zonage: "",
      }),
    ).toThrow("Technique est manquante");
  });

  it("refuse une technique non textuelle", () => {
    expect(() =>
      createDemoZonage({
        ...validZonageData,
        Technique_Zonage: 123,
      }),
    ).toThrow("Technique est manquante");
  });

  it("refuse un zonage identique existant", () => {
    demoApi.demoFind.mockReturnValue([createZonage()]);

    expect(() => createDemoZonage(validZonageData)).toThrow(
      "Un zonage identique existe déjà avec le même nom, la même position, la même orientation et la même technique.",
    );

    expect(demoApi.demoCreate).not.toHaveBeenCalled();
  });

  it("autorise un zonage avec un nom identique mais une position différente", () => {
    demoApi.demoFind.mockReturnValue([]);

    expect(() =>
      createDemoZonage({
        ...validZonageData,
        Position_Zonage: "Droite",
      }),
    ).not.toThrow();
  });
});

// --------------------------------------------------
// UPDATE
// --------------------------------------------------

describe("updateDemoZonage", () => {
  beforeEach(() => {
    demoApi.demoGetById.mockReturnValue(createZonage());
  });

  it("modifie un zonage existant", () => {
    const result = updateDemoZonage(zonageId, {
      ...validZonageData,
      Nom_Zonage: "Nouveau nom",
    });

    expect(demoApi.demoUpdate).toHaveBeenCalledWith(
      "T_Zonages",
      zonageId,
      expect.objectContaining({
        Nom_Zonage: "Nouveau nom",
      }),
    );

    expect(result.Nom_Zonage).toBe("Nouveau nom");
  });

  it("refuse un zonage inexistant", () => {
    demoApi.demoGetById.mockReturnValue(null);

    expect(() => updateDemoZonage(zonageId, validZonageData)).toThrow(
      "Zonage non trouvé",
    );

    expect(demoApi.demoUpdate).not.toHaveBeenCalled();
  });

  it("refuse un nom absent", () => {
    expect(() =>
      updateDemoZonage(zonageId, {
        ...validZonageData,
        Nom_Zonage: "",
      }),
    ).toThrow("Nom de zonage est manquant");
  });

  it("refuse une technique absente", () => {
    expect(() =>
      updateDemoZonage(zonageId, {
        ...validZonageData,
        Technique_Zonage: "",
      }),
    ).toThrow("Technique est manquante");
  });

  it("refuse un doublon avec un autre zonage", () => {
    demoApi.demoFind.mockReturnValue([
      createZonage({
        ID_Zonage: otherZonageId,
      }),
    ]);

    expect(() => updateDemoZonage(zonageId, validZonageData)).toThrow(
      "Un zonage identique existe déjà avec le même nom, la même position, la même orientation et la même technique.",
    );

    expect(demoApi.demoUpdate).not.toHaveBeenCalled();
  });

  it("ignore le zonage lui-même lors du contrôle des doublons", () => {
    demoApi.demoFind.mockImplementation((table, predicate) =>
      [createZonage()].filter(predicate),
    );

    expect(() => updateDemoZonage(zonageId, validZonageData)).not.toThrow();
  });

  it("normalise les espaces avant la modification", () => {
    updateDemoZonage(zonageId, {
      Nom_Zonage: " Dos ",
      Position_Zonage: " Gauche ",
      Orientation_Zonage: " Face ",
      Technique_Zonage: " Palpation ",
    });

    expect(demoApi.demoUpdate).toHaveBeenCalledWith(
      "T_Zonages",
      zonageId,
      validZonageData,
    );
  });
});

// --------------------------------------------------
// DELETE
// --------------------------------------------------

describe("deleteDemoZonage", () => {
  beforeEach(() => {
    demoApi.demoGetById.mockReturnValue(createZonage());

    demoApi.demoFind.mockReturnValue([]);
  });

  it("supprime un zonage existant sans association", () => {
    const result = deleteDemoZonage(zonageId);

    expect(demoApi.demoDelete).toHaveBeenCalledWith("T_Zonages", zonageId);

    expect(result).toBeNull();
  });

  it("refuse un zonage inexistant", () => {
    demoApi.demoGetById.mockReturnValue(null);

    expect(() => deleteDemoZonage(zonageId)).toThrow("Zonage non trouvé");

    expect(demoApi.demoDelete).not.toHaveBeenCalled();
  });

  it("refuse de supprimer un zonage associé à une consultation", () => {
    demoApi.demoFind.mockReturnValue([
      {
        ID_Zonage: zonageId,
        ID_Consultation: "consultation-1",
      },
    ]);

    expect(() => deleteDemoZonage(zonageId)).toThrow(
      "Impossible de supprimer ce zonage car il est utilisé dans une ou plusieurs consultations.",
    );

    expect(demoApi.demoDelete).not.toHaveBeenCalled();
  });

  it("vérifie les associations avec le bon identifiant", () => {
    demoApi.demoFind.mockImplementation((table, predicate) =>
      [{ ID_Zonage: otherZonageId }].filter(predicate),
    );

    expect(() => deleteDemoZonage(zonageId)).not.toThrow();

    expect(demoApi.demoDelete).toHaveBeenCalledWith("T_Zonages", zonageId);
  });
});
