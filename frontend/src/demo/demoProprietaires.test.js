/**
 * Tests de demoProprietaires.js
 *
 * @vitest-environment jsdom
 */

import { beforeEach, describe, expect, it } from "vitest";

import {
  getDemoProprietaires,
  getDemoProprietaire,
  createDemoProprietaire,
  updateDemoProprietaire,
  deleteDemoProprietaire,
} from "./demoProprietaires.js";

import {
  initializeDatabase,
  DEMO_DATABASE,
  getAll,
  insert,
} from "./demoSeed.js";

import { demoLogin, demoLogout } from "./demoAuth.js";

const PRO_EMAIL = "thomas.martin@gestal-demo.fr";
const PRO_PASSWORD = "demo";

function validProprietaire(overrides = {}) {
  return {
    nom: "  DURAND ",
    prenom: "  jean-pierre ",
    email: " JEAN@EXAMPLE.FR ",
    adresse: " 10 rue des Lilas ",
    ville: " Nantes ",
    cp: " 44000 ",
    tel: " 0600000000 ",
    civilite: " Monsieur ",
    raisonSociale: " Particulier ",
    etablissement: "",
    commentaire: " Client de test ",
    ...overrides,
  };
}

function loginPro() {
  demoLogin(PRO_EMAIL, PRO_PASSWORD);
}

describe("demoProprietaires - lecture", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
    loginPro();
  });

  it("récupère les propriétaires du professionnel", () => {
    expect(getDemoProprietaires()).toHaveLength(2);
  });

  it("trie les propriétaires par nom et prénom", () => {
    const proprietaires = getDemoProprietaires();

    const noms = proprietaires.map((p) => p.Nom_Proprietaire);

    expect(noms).toEqual([...noms].sort());
  });

  it("récupère un propriétaire par identifiant", () => {
    const proprietaire = getDemoProprietaire("demo-proprietaire-001");

    expect(proprietaire.Nom_Proprietaire).toBe("DURAND");
  });

  it("refuse un propriétaire inexistant", () => {
    expect(() => getDemoProprietaire("inconnu")).toThrow(
      "Propriétaire introuvable.",
    );
  });

  it("refuse un accès sans authentification", () => {
    demoLogout();

    expect(() => getDemoProprietaires()).toThrow(
      "Utilisateur DEMO introuvable.",
    );
  });

  it("ne retourne pas les propriétaires d'un autre utilisateur", () => {
    demoLogout();

    demoLogin("sophie.durand@gestal-demo.fr", "demo");

    expect(getDemoProprietaires()).toEqual([]);
  });
});

describe("demoProprietaires - création", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
    loginPro();
  });

  it("crée un propriétaire avec des données normalisées", () => {
    const proprietaire = createDemoProprietaire(validProprietaire());

    expect(proprietaire.Nom_Proprietaire).toBe("DURAND");
    expect(proprietaire.Prenom_Proprietaire).toBe("Jean-Pierre");
    expect(proprietaire.Email_Proprietaire).toBe("jean@example.fr");
    expect(proprietaire.Adresse_Proprietaire).toBe("10 rue des Lilas");
    expect(proprietaire.Ville_Proprietaire).toBe("Nantes");
    expect(proprietaire.CP_Proprietaire).toBe("44000");
    expect(proprietaire.Tel_Proprietaire).toBe("0600000000");
  });

  it("associe automatiquement le propriétaire au professionnel connecté", () => {
    const proprietaire = createDemoProprietaire(validProprietaire());

    expect(proprietaire.ID_User).toBe("demo-pro-001");
  });

  it("enregistre une date de création", () => {
    const proprietaire = createDemoProprietaire(validProprietaire());

    expect(new Date(proprietaire.Date_User).getTime()).not.toBeNaN();
  });

  it("utilise Particulier comme raison sociale par défaut", () => {
    const proprietaire = createDemoProprietaire(
      validProprietaire({ raisonSociale: "" }),
    );

    expect(proprietaire.Raison_sociale).toBe("Particulier");
  });

  it("transforme les champs facultatifs vides en null", () => {
    const proprietaire = createDemoProprietaire(
      validProprietaire({
        civilite: "",
        etablissement: "",
        commentaire: "",
      }),
    );

    expect(proprietaire.Civilite_Proprietaire).toBeNull();
    expect(proprietaire.Etablissement).toBeNull();
    expect(proprietaire.Commentaire_Proprietaire).toBeNull();
  });

  it("refuse des données nulles", () => {
    expect(() => createDemoProprietaire(null)).toThrow(
      "Données du propriétaire invalides.",
    );
  });

  it.each(["nom", "prenom", "email", "adresse", "ville", "cp", "tel"])(
    "refuse un champ obligatoire vide : %s",
    (field) => {
      expect(() =>
        createDemoProprietaire(validProprietaire({ [field]: " " })),
      ).toThrow(`${field} est obligatoire.`);
    },
  );

  it("refuse une adresse email invalide", () => {
    expect(() =>
      createDemoProprietaire(validProprietaire({ email: "adresse-invalide" })),
    ).toThrow("Adresse email invalide.");
  });

  it("refuse une civilité non textuelle", () => {
    expect(() =>
      createDemoProprietaire(validProprietaire({ civilite: 123 })),
    ).toThrow("civilite doit être une chaîne de caractères.");
  });
});

describe("demoProprietaires - modification", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
    loginPro();
  });

  it("modifie un propriétaire", () => {
    const proprietaire = updateDemoProprietaire(
      "demo-proprietaire-001",
      validProprietaire({ nom: "MARTIN" }),
    );

    expect(proprietaire.Nom_Proprietaire).toBe("MARTIN");
  });

  it("conserve l'identifiant et le propriétaire du compte", () => {
    const proprietaire = updateDemoProprietaire(
      "demo-proprietaire-001",
      validProprietaire(),
    );

    expect(proprietaire.ID_Proprietaire).toBe("demo-proprietaire-001");
    expect(proprietaire.ID_User).toBe("demo-pro-001");
  });

  it("refuse de modifier un propriétaire inexistant", () => {
    expect(() =>
      updateDemoProprietaire("inconnu", validProprietaire()),
    ).toThrow("Propriétaire introuvable.");
  });

  it("refuse les données invalides lors d'une modification", () => {
    expect(() => updateDemoProprietaire("demo-proprietaire-001", null)).toThrow(
      "Données du propriétaire invalides.",
    );
  });
});

describe("demoProprietaires - suppression", () => {
  beforeEach(() => {
    localStorage.clear();
    initializeDatabase(DEMO_DATABASE);
    loginPro();
  });

  it("refuse la suppression si une prestation est associée", () => {
    expect(() => deleteDemoProprietaire("demo-proprietaire-001")).toThrow(
      "Impossible de supprimer ce propriétaire : des prestations lui sont encore associées.",
    );
  });

  it("refuse la suppression d'un propriétaire inexistant", () => {
    expect(() => deleteDemoProprietaire("inconnu")).toThrow(
      "Propriétaire introuvable.",
    );
  });

  it("supprime un propriétaire sans dépendance", () => {
    const proprietaire = createDemoProprietaire(validProprietaire());

    expect(deleteDemoProprietaire(proprietaire.ID_Proprietaire)).toBeNull();

    expect(
      getAll("T_Proprietaires").some(
        (p) => p.ID_Proprietaire === proprietaire.ID_Proprietaire,
      ),
    ).toBe(false);
  });

  it("supprime les animaux, consultations et associations en cascade", () => {
    const proprietaire = createDemoProprietaire(validProprietaire());

    const animal = insert("T_Animaux", {
      ID_Animal: "cascade-animal",
      ID_Proprietaire: proprietaire.ID_Proprietaire,
      Nom_Animal: "TEST",
      Genre_Animal: "Chien",
      Date_Naissance_Animal: "2020-01-01T00:00:00.000Z",
      Sexe_Animal: "Mâle",
    });

    const consultation = insert("T_Consultations", {
      ID_Consultation: "cascade-consultation",
      ID_Prestation: "prestation-inexistante",
      ID_Animal: animal.ID_Animal,
    });

    insert("T_Consultation_Zonages", {
      ID_Consultation_Zonage: "cascade-zonage",
      ID_Consultation: consultation.ID_Consultation,
      ID_Zonage: "demo-zonage-001",
    });

    deleteDemoProprietaire(proprietaire.ID_Proprietaire);

    expect(
      getAll("T_Animaux").some((a) => a.ID_Animal === animal.ID_Animal),
    ).toBe(false);

    expect(
      getAll("T_Consultations").some(
        (c) => c.ID_Consultation === consultation.ID_Consultation,
      ),
    ).toBe(false);

    expect(
      getAll("T_Consultation_Zonages").some(
        (z) => z.ID_Consultation_Zonage === "cascade-zonage",
      ),
    ).toBe(false);
  });

  it("refuse la suppression d'un propriétaire appartenant à un autre utilisateur", () => {
    demoLogout();
    demoLogin("sophie.durand@gestal-demo.fr", "demo");

    expect(() => deleteDemoProprietaire("demo-proprietaire-001")).toThrow(
      "Propriétaire introuvable.",
    );
  });
});
