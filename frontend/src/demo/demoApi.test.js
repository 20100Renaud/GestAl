/**
 * Tests de demoApi.js
 *
 * @vitest-environment jsdom
 */

import { beforeEach, describe, expect, it } from "vitest";

import {
  demoFindOne,
  demoGetAll,
  demoGetById,
  demoCreate,
  demoUpdate,
  demoDelete,
  demoFind,
} from "./demoApi.js";

import { initializeDatabase, DEMO_DATABASE } from "./demoSeed.js";

describe("demoApi - initialisation", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
  });

  it("récupère toutes les données d'une table", () => {
    const users = demoGetAll("T_Users");

    expect(users).toHaveLength(3);
    expect(users[0].ID_User).toBeDefined();
  });

  it("récupère un enregistrement par identifiant", () => {
    const animal = demoGetById("T_Animaux", "demo-animal-001");

    expect(animal).not.toBeNull();
    expect(animal.Nom_Animal).toBe("Bella");
  });

  it("retourne null pour un identifiant inexistant", () => {
    expect(demoGetById("T_Animaux", "inconnu")).toBeNull();
  });
});

describe("demoApi - création", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
  });

  it("crée un nouvel enregistrement", () => {
    const animal = demoCreate("T_Animaux", {
      ID_Animal: "test-animal",
      Nom_Animal: "Rex",
      Genre_Animal: "Chien",
    });

    expect(animal.ID_Animal).toBe("test-animal");
    expect(animal.Nom_Animal).toBe("Rex");

    expect(demoGetById("T_Animaux", "test-animal")).not.toBeNull();
  });

  it("génère un identifiant automatiquement", () => {
    const animal = demoCreate("T_Animaux", {
      Nom_Animal: "Rex",
    });

    expect(animal.ID_Animal).toBeTruthy();
  });

  it("refuse un identifiant déjà utilisé", () => {
    expect(() =>
      demoCreate("T_Animaux", {
        ID_Animal: "demo-animal-001",
        Nom_Animal: "Doublon",
      }),
    ).toThrow();
  });
});

describe("demoApi - modification", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
  });

  it("modifie un enregistrement", () => {
    const animal = demoUpdate("T_Animaux", "demo-animal-001", {
      Nom_Animal: "Bella modifiée",
    });

    expect(animal.Nom_Animal).toBe("Bella modifiée");

    expect(demoGetById("T_Animaux", "demo-animal-001").Nom_Animal).toBe(
      "Bella modifiée",
    );
  });

  it("conserve l'identifiant original", () => {
    const animal = demoUpdate("T_Animaux", "demo-animal-001", {
      ID_Animal: "nouvel-id",
    });

    expect(animal.ID_Animal).toBe("demo-animal-001");
  });

  it("refuse de modifier un enregistrement inexistant", () => {
    expect(() =>
      demoUpdate("T_Animaux", "inconnu", {
        Nom_Animal: "Test",
      }),
    ).toThrow();
  });
});

describe("demoApi - suppression", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
  });

  it("supprime un enregistrement", () => {
    demoDelete("T_Animaux", "demo-animal-001");

    expect(demoGetById("T_Animaux", "demo-animal-001")).toBeNull();
  });

  it("refuse de supprimer un enregistrement inexistant", () => {
    expect(() => demoDelete("T_Animaux", "inconnu")).toThrow();
  });
});

describe("demoApi - recherche", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
  });

  it("recherche le premier enregistrement correspondant", () => {
    const user = demoFindOne("T_Users", (item) => item.Role_User === "ADMIN");

    expect(user).not.toBeNull();
    expect(user.Email_User).toBe("admin@gestal-demo.fr");
  });

  it("retourne null si aucun enregistrement ne correspond", () => {
    const result = demoFindOne(
      "T_Users",
      (item) => item.Role_User === "INCONNU",
    );

    expect(result).toBeNull();
  });

  it("recherche plusieurs enregistrements", () => {
    const animals = demoFind(
      "T_Animaux",
      (item) => item.Genre_Animal === "Cheval",
    );

    expect(animals).toHaveLength(2);
  });

  it("retourne un tableau vide si aucun résultat", () => {
    const result = demoFind(
      "T_Animaux",
      (item) => item.Nom_Animal === "Inconnu",
    );

    expect(result).toEqual([]);
  });
});
