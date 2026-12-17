/**
 * Tests de demoSeed.js
 *
 * Exécution : npm test
 *
 * @vitest-environment jsdom
 */

import { beforeEach, describe, expect, it } from "vitest";

import {
  DEMO_DATABASE,
  EMPTY_DATABASE,
  initializeDatabase,
  getDatabase,
  getAll,
  getById,
  insert,
  update,
  remove,
  resetDatabase,
  resetDemoApplication,
} from "./demoSeed.js";

import { DEMO_STORAGE_KEY, DEMO_AUTH_KEY, DEMO_VERSION } from "../config.js";

// --------------------------------------------------
// INITIALISATION
// --------------------------------------------------

describe("demoSeed - initialisation", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("initialise la base avec DEMO_DATABASE", () => {
    const database = initializeDatabase(DEMO_DATABASE);

    expect(database.version).toBe(DEMO_VERSION);
    expect(database.tables).toEqual(DEMO_DATABASE);

    expect(getAll("T_Users")).toHaveLength(DEMO_DATABASE.T_Users.length);
  });

  it("conserve une base déjà initialisée", () => {
    initializeDatabase(DEMO_DATABASE);

    insert("T_Animaux", {
      ID_Animal: "test-animal",
      Nom_Animal: "Test",
    });

    const database = initializeDatabase(DEMO_DATABASE);

    expect(database.tables.T_Animaux).toHaveLength(
      DEMO_DATABASE.T_Animaux.length + 1,
    );
  });

  it("ne partage pas les références avec DEMO_DATABASE", () => {
    initializeDatabase(DEMO_DATABASE);

    const animal = getAll("T_Animaux")[0];

    update("T_Animaux", animal.ID_Animal, {
      Nom_Animal: "Modification",
    });

    expect(DEMO_DATABASE.T_Animaux[0].Nom_Animal).not.toBe("Modification");
  });

  it("lève une erreur si la base n'est pas initialisée", () => {
    expect(() => getDatabase()).toThrow();
  });
});

// --------------------------------------------------
// LECTURE
// --------------------------------------------------

describe("demoSeed - lecture", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
  });

  it("récupère tous les enregistrements", () => {
    expect(getAll("T_Users")).toHaveLength(3);
  });

  it("récupère un enregistrement par identifiant", () => {
    const user = getById("T_Users", "demo-admin-001");

    expect(user).not.toBeNull();
    expect(user.Nom_User).toBe("DEMO");
  });

  it("retourne null si l'identifiant est absent", () => {
    expect(getById("T_Users", "inconnu")).toBeNull();
  });

  it("retourne null si l'identifiant est null", () => {
    expect(getById("T_Users", null)).toBeNull();
  });

  it("lève une erreur pour une table inconnue", () => {
    expect(() => getAll("T_Inconnue")).toThrow();
  });
});

// --------------------------------------------------
// CREATION
// --------------------------------------------------

describe("demoSeed - insertion", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
  });

  it("ajoute un enregistrement", () => {
    const animal = insert("T_Animaux", {
      ID_Animal: "test-animal",
      Nom_Animal: "Rex",
    });

    expect(animal.Nom_Animal).toBe("Rex");

    expect(getById("T_Animaux", "test-animal")).not.toBeNull();
  });

  it("génère un identifiant si nécessaire", () => {
    const animal = insert("T_Animaux", {
      Nom_Animal: "Rex",
    });

    expect(animal.ID_Animal).toBeTruthy();
  });

  it("refuse un identifiant déjà utilisé", () => {
    expect(() =>
      insert("T_Animaux", {
        ID_Animal: "demo-animal-001",
        Nom_Animal: "Doublon",
      }),
    ).toThrow("Cet identifiant existe déjà.");
  });

  it("refuse un enregistrement invalide", () => {
    expect(() => insert("T_Animaux", null)).toThrow();
  });
});

// --------------------------------------------------
// MODIFICATION
// --------------------------------------------------

describe("demoSeed - modification", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
  });

  it("modifie un enregistrement", () => {
    const animal = update("T_Animaux", "demo-animal-001", {
      Nom_Animal: "Bella modifiée",
    });

    expect(animal.Nom_Animal).toBe("Bella modifiée");
  });

  it("ne modifie pas l'identifiant", () => {
    const animal = update("T_Animaux", "demo-animal-001", {
      ID_Animal: "nouvel-identifiant",
    });

    expect(animal.ID_Animal).toBe("demo-animal-001");
  });

  it("refuse de modifier un enregistrement inexistant", () => {
    expect(() =>
      update("T_Animaux", "inconnu", {
        Nom_Animal: "Test",
      }),
    ).toThrow("Enregistrement introuvable.");
  });

  it("refuse des données de modification invalides", () => {
    expect(() => update("T_Animaux", "demo-animal-001", null)).toThrow();
  });
});

// --------------------------------------------------
// SUPPRESSION
// --------------------------------------------------

describe("demoSeed - suppression", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
  });

  it("supprime un enregistrement", () => {
    const deleted = remove("T_Animaux", "demo-animal-001");

    expect(deleted.ID_Animal).toBe("demo-animal-001");

    expect(getById("T_Animaux", "demo-animal-001")).toBeNull();
  });

  it("refuse de supprimer un enregistrement inexistant", () => {
    expect(() => remove("T_Animaux", "inconnu")).toThrow(
      "Enregistrement introuvable.",
    );
  });
});

// --------------------------------------------------
// PERSISTANCE
// --------------------------------------------------

describe("demoSeed - persistance", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
  });

  it("conserve les modifications dans localStorage", () => {
    update("T_Animaux", "demo-animal-001", {
      Nom_Animal: "Bella persistante",
    });

    const saved = JSON.parse(localStorage.getItem(DEMO_STORAGE_KEY));

    expect(
      saved.tables.T_Animaux.find(
        (animal) => animal.ID_Animal === "demo-animal-001",
      ).Nom_Animal,
    ).toBe("Bella persistante");
  });

  it("retrouve les données après une nouvelle lecture", () => {
    insert("T_Animaux", {
      ID_Animal: "animal-persistant",
      Nom_Animal: "Rex",
    });

    const database = initializeDatabase(DEMO_DATABASE);

    expect(
      database.tables.T_Animaux.find(
        (animal) => animal.ID_Animal === "animal-persistant",
      ),
    ).toBeTruthy();
  });
});

// --------------------------------------------------
// RESET DATABASE
// --------------------------------------------------

describe("demoSeed - resetDatabase", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
  });

  it("restaure les données initiales par défaut", () => {
    insert("T_Animaux", {
      ID_Animal: "animal-temporaire",
      Nom_Animal: "Temporaire",
    });

    const database = resetDatabase();

    expect(database.tables).toEqual(DEMO_DATABASE);
    expect(getAll("T_Animaux")).toHaveLength(DEMO_DATABASE.T_Animaux.length);
  });

  it("peut réinitialiser une base vide", () => {
    const database = resetDatabase(EMPTY_DATABASE);

    expect(database.tables).toEqual(EMPTY_DATABASE);
  });

  it("conserve l'authentification", () => {
    localStorage.setItem(DEMO_AUTH_KEY, "true");

    resetDatabase();

    expect(localStorage.getItem(DEMO_AUTH_KEY)).toBe("true");
  });

  it("met à jour la version de la base", () => {
    const database = resetDatabase();

    expect(database.version).toBe(DEMO_VERSION);
  });
});

// --------------------------------------------------
// RESET APPLICATION
// --------------------------------------------------

describe("demoSeed - resetDemoApplication", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
  });

  it("restaure les données initiales par défaut", () => {
    insert("T_Animaux", {
      ID_Animal: "animal-temporaire",
      Nom_Animal: "Temporaire",
    });

    const database = resetDemoApplication();

    expect(database.tables).toEqual(DEMO_DATABASE);
  });

  it("supprime l'authentification", () => {
    localStorage.setItem(DEMO_AUTH_KEY, "true");

    resetDemoApplication();

    expect(localStorage.getItem(DEMO_AUTH_KEY)).toBeNull();
  });

  it("peut réinitialiser avec une base vide", () => {
    const database = resetDemoApplication(EMPTY_DATABASE);

    expect(database.tables).toEqual(EMPTY_DATABASE);
    expect(localStorage.getItem(DEMO_AUTH_KEY)).toBeNull();
  });
});
