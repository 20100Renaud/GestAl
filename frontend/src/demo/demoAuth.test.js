/**
 * Tests de demoAuth.js
 *
 * @vitest-environment jsdom
 */

import { beforeEach, describe, expect, it } from "vitest";

import {
  getDemoUser,
  isDemoAuthenticated,
  demoLogin,
  demoLogout,
} from "./demoAuth.js";

import { initializeDatabase, DEMO_DATABASE } from "./demoSeed.js";

import { DEMO_AUTH_KEY } from "../config.js";

describe("demoAuth - initialisation", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
  });

  it("ne considère pas un visiteur comme authentifié", () => {
    expect(isDemoAuthenticated()).toBe(false);
    expect(getDemoUser()).toBeNull();
  });

  it("retourne null sans session", () => {
    expect(getDemoUser()).toBeNull();
  });

  it("retourne null avec une session false", () => {
    localStorage.setItem(DEMO_AUTH_KEY, "false");

    expect(getDemoUser()).toBeNull();
  });
});

describe("demoAuth - connexion", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
  });

  it("connecte un administrateur", () => {
    const user = demoLogin("admin@gestal-demo.fr", "demo");

    expect(user).toBeDefined();
    expect(user.Role_User).toBe("ADMIN");
    expect(user.role).toBe("ADMIN");
  });

  it("connecte un professionnel", () => {
    const user = demoLogin("thomas.martin@gestal-demo.fr", "demo");

    expect(user.Role_User).toBe("PRO");
    expect(user.role).toBe("PRO");
  });

  it("connecte un client", () => {
    const user = demoLogin("sophie.durand@gestal-demo.fr", "demo");

    expect(user.Role_User).toBe("CLIENT");
    expect(user.role).toBe("CLIENT");
  });

  it("accepte les espaces autour de l'adresse email", () => {
    const user = demoLogin("  admin@gestal-demo.fr  ", "demo");

    expect(user.Role_User).toBe("ADMIN");
  });

  it("accepte les majuscules dans l'adresse email", () => {
    const user = demoLogin("ADMIN@GESTAL-DEMO.FR", "demo");

    expect(user.Role_User).toBe("ADMIN");
  });

  it("refuse un email inconnu", () => {
    expect(() => demoLogin("inconnu@example.com", "demo")).toThrow(
      "Identifiants de démonstration incorrects.",
    );
  });

  it("refuse un mot de passe incorrect", () => {
    expect(() => demoLogin("admin@gestal-demo.fr", "incorrect")).toThrow(
      "Identifiants de démonstration incorrects.",
    );
  });

  it("enregistre la session dans localStorage", () => {
    demoLogin("admin@gestal-demo.fr", "demo");

    const session = JSON.parse(localStorage.getItem(DEMO_AUTH_KEY));

    expect(session.ID_User).toBe("demo-admin-001");
  });
});

describe("demoAuth - récupération de session", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
  });

  it("retrouve l'utilisateur connecté", () => {
    demoLogin("admin@gestal-demo.fr", "demo");

    const user = getDemoUser();

    expect(user).not.toBeNull();
    expect(user.ID_User).toBe("demo-admin-001");
    expect(user.role).toBe("ADMIN");
  });

  it("confirme une authentification valide", () => {
    demoLogin("admin@gestal-demo.fr", "demo");

    expect(isDemoAuthenticated()).toBe(true);
  });

  it("supporte l'ancien format de session true", () => {
    localStorage.setItem(DEMO_AUTH_KEY, "true");

    const user = getDemoUser();

    expect(user).not.toBeNull();
    expect(user.Role_User).toBe("ADMIN");
    expect(user.role).toBe("ADMIN");
  });

  it("retourne null pour une session JSON invalide", () => {
    localStorage.setItem(DEMO_AUTH_KEY, "{invalid-json");

    expect(getDemoUser()).toBeNull();
  });

  it("retourne null si l'utilisateur de la session n'existe plus", () => {
    localStorage.setItem(DEMO_AUTH_KEY, JSON.stringify({ ID_User: "inconnu" }));

    expect(getDemoUser()).toBeNull();
  });

  it("ne considère pas une session invalide comme authentifiée", () => {
    localStorage.setItem(DEMO_AUTH_KEY, JSON.stringify({ ID_User: "inconnu" }));

    expect(isDemoAuthenticated()).toBe(false);
  });
});

describe("demoAuth - déconnexion", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
  });

  it("supprime la session", () => {
    demoLogin("admin@gestal-demo.fr", "demo");

    demoLogout();

    expect(localStorage.getItem(DEMO_AUTH_KEY)).toBeNull();
  });

  it("déconnecte effectivement l'utilisateur", () => {
    demoLogin("admin@gestal-demo.fr", "demo");

    demoLogout();

    expect(isDemoAuthenticated()).toBe(false);
    expect(getDemoUser()).toBeNull();
  });
});
