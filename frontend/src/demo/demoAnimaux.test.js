/**
 * Tests de demoAnimaux.js
 *
 * @vitest-environment jsdom
 */

import { beforeEach, describe, expect, it } from "vitest";

import {
  getDemoAnimaux,
  getDemoAnimal,
  createDemoAnimal,
  updateDemoAnimal,
  deleteDemoAnimal,
} from "./demoAnimaux.js";

import {
  initializeDatabase,
  DEMO_DATABASE,
  getAll,
  insert,
} from "./demoSeed.js";

const USER_ID = "demo-pro-001";

function validAnimal(overrides = {}) {
  return {
    ID_Proprietaire: "demo-proprietaire-001",
    Nom_Animal: "Rex",
    Genre_Animal: "chien",
    Race_Animal: "berger australien",
    Date_Naissance_Animal: "2020-05-10",
    Sexe_Animal: "Mâle",
    Memo_Animal: "  Animal de test  ",
    ...overrides,
  };
}

describe("demoAnimaux - lecture", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
  });

  it("récupère les animaux du professionnel", () => {
    const animaux = getDemoAnimaux(USER_ID);

    expect(animaux).toHaveLength(3);
  });

  it("enrichit les animaux avec leur propriétaire", () => {
    const animal = getDemoAnimal("demo-animal-001", USER_ID);

    expect(animal.Proprietaire_Animal).not.toBeNull();
    expect(animal.Proprietaire_Animal.ID_Proprietaire).toBe(
      "demo-proprietaire-001",
    );
  });

  it("trie les animaux par ordre alphabétique", () => {
    const animaux = getDemoAnimaux(USER_ID);

    const noms = animaux.map((animal) => animal.Nom_Animal);

    expect(noms).toEqual([...noms].sort((a, b) => a.localeCompare(b, "fr")));
  });

  it("ne retourne pas les animaux d'un autre utilisateur", () => {
    expect(getDemoAnimaux("autre-utilisateur")).toEqual([]);
  });

  it("refuse de consulter un animal inexistant", () => {
    expect(() => getDemoAnimal("inconnu", USER_ID)).toThrow(
      "Animal introuvable.",
    );
  });

  it("refuse de consulter un animal appartenant à un autre utilisateur", () => {
    expect(() => getDemoAnimal("demo-animal-001", "autre-utilisateur")).toThrow(
      "Propriétaire introuvable.",
    );
  });
});

describe("demoAnimaux - création", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
  });

  it("crée un animal avec des données normalisées", () => {
    const animal = createDemoAnimal(
      validAnimal({
        Nom_Animal: "  rex  ",
        Genre_Animal: "chien",
        Race_Animal: "berger australien",
      }),
      USER_ID,
    );

    expect(animal.Nom_Animal).toBe("REX");
    expect(animal.Genre_Animal).toBe("Chien");
    expect(animal.Race_Animal).toBe("Berger Australien");
    expect(animal.Memo_Animal).toBe("Animal de test");
    expect(animal.Proprietaire_Animal).toBeTruthy();
  });

  it("normalise la date au format ISO", () => {
    const animal = createDemoAnimal(validAnimal(), USER_ID);

    expect(animal.Date_Naissance_Animal).toBe(
      new Date("2020-05-10").toISOString(),
    );
  });

  it("accepte une race vide et la transforme en null", () => {
    const animal = createDemoAnimal(validAnimal({ Race_Animal: " " }), USER_ID);

    expect(animal.Race_Animal).toBeNull();
  });

  it("accepte un commentaire vide et le transforme en null", () => {
    const animal = createDemoAnimal(validAnimal({ Memo_Animal: " " }), USER_ID);

    expect(animal.Memo_Animal).toBeNull();
  });

  it("refuse un propriétaire manquant", () => {
    expect(() =>
      createDemoAnimal(validAnimal({ ID_Proprietaire: "" }), USER_ID),
    ).toThrow("Propriétaire requis.");
  });

  it.each([
    ["Nom_Animal", ""],
    ["Genre_Animal", ""],
    ["Date_Naissance_Animal", ""],
    ["Sexe_Animal", ""],
  ])("refuse un champ obligatoire manquant : %s", (field, value) => {
    expect(() =>
      createDemoAnimal(validAnimal({ [field]: value }), USER_ID),
    ).toThrow(`${field} est obligatoire.`);
  });

  it("refuse une date invalide", () => {
    expect(() =>
      createDemoAnimal(
        validAnimal({ Date_Naissance_Animal: "date-invalide" }),
        USER_ID,
      ),
    ).toThrow("Date de naissance invalide.");
  });

  it("refuse un propriétaire inexistant", () => {
    expect(() =>
      createDemoAnimal(validAnimal({ ID_Proprietaire: "inconnu" }), USER_ID),
    ).toThrow("Propriétaire introuvable.");
  });

  it("refuse un propriétaire appartenant à un autre utilisateur", () => {
    expect(() => createDemoAnimal(validAnimal(), "autre-utilisateur")).toThrow(
      "Propriétaire introuvable.",
    );
  });

  it("refuse une race qui n'est pas une chaîne", () => {
    expect(() =>
      createDemoAnimal(validAnimal({ Race_Animal: 123 }), USER_ID),
    ).toThrow("Race_Animal doit être une chaîne de caractères.");
  });
});

describe("demoAnimaux - modification", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
  });

  it("modifie un animal", () => {
    const animal = updateDemoAnimal(
      "demo-animal-001",
      { Nom_Animal: "  bella modifiée  " },
      USER_ID,
    );

    expect(animal.Nom_Animal).toBe("BELLA MODIFIÉE");
  });

  it("conserve les champs non modifiés", () => {
    const animal = updateDemoAnimal(
      "demo-animal-001",
      { Nom_Animal: "Bella modifiée" },
      USER_ID,
    );

    expect(animal.Genre_Animal).toBe("Cheval");
    expect(animal.Sexe_Animal).toBe("Femelle");
  });

  it("refuse de modifier un animal inexistant", () => {
    expect(() =>
      updateDemoAnimal("inconnu", { Nom_Animal: "Test" }, USER_ID),
    ).toThrow("Animal introuvable.");
  });

  it("refuse de modifier un animal appartenant à un autre utilisateur", () => {
    expect(() =>
      updateDemoAnimal(
        "demo-animal-001",
        { Nom_Animal: "Test" },
        "autre-utilisateur",
      ),
    ).toThrow("Propriétaire introuvable.");
  });

  it("refuse de transférer un animal vers un propriétaire non autorisé", () => {
    expect(() =>
      updateDemoAnimal(
        "demo-animal-001",
        { ID_Proprietaire: "inconnu" },
        USER_ID,
      ),
    ).toThrow("Propriétaire introuvable.");
  });
});

describe("demoAnimaux - suppression", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
  });

  it("supprime un animal sans consultation", () => {
    insert("T_Animaux", {
      ID_Animal: "animal-sans-consultation",
      ...validAnimal(),
    });

    expect(deleteDemoAnimal("animal-sans-consultation", USER_ID)).toBeNull();

    expect(
      getAll("T_Animaux").some(
        (animal) => animal.ID_Animal === "animal-sans-consultation",
      ),
    ).toBe(false);
  });

  it("refuse de supprimer un animal ayant des consultations", () => {
    expect(() => deleteDemoAnimal("demo-animal-001", USER_ID)).toThrow(
      "Impossible de supprimer cet animal : des consultations lui sont associées.",
    );
  });

  it("refuse de supprimer un animal inexistant", () => {
    expect(() => deleteDemoAnimal("inconnu", USER_ID)).toThrow(
      "Animal introuvable.",
    );
  });

  it("refuse de supprimer un animal appartenant à un autre utilisateur", () => {
    expect(() =>
      deleteDemoAnimal("demo-animal-001", "autre-utilisateur"),
    ).toThrow("Propriétaire introuvable.");
  });
});
