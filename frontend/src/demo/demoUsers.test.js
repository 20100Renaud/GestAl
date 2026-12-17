import { describe, it, expect, beforeEach, vi } from "vitest";

import {
  getDemoUsers,
  getDemoUser,
  createDemoUser,
  updateDemoUser,
  deleteDemoUser,
  getDemoMyProfile,
  updateDemoMyProfile,
} from "./demoUsers.js";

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
}));

const userId = "user-1";
const otherUserId = "user-2";

const createUser = (overrides = {}) => ({
  ID_User: userId,
  Role_User: "PRO",
  Nom_User: "Dupont",
  Prenom_User: "Jean",
  Email_User: "jean@example.com",
  Password_Hash_User: "secret123",
  Date_User: "2025-01-01T10:00:00.000Z",
  Civilite_User: "M.",
  Pratique: "Canin",
  Adresse_User: "10 rue de Paris",
  Ville_User: "Paris",
  CP_User: "75000",
  Tel_User: "0102030405",
  ...overrides,
});

const validUserData = {
  Nom_User: "Martin",
  Prenom_User: "Paul",
  Email_User: "paul@example.com",
  Password_Hash_User: "secret123",
  Role_User: "PRO",
};

// --------------------------------------------------
// SETUP
// --------------------------------------------------

beforeEach(() => {
  vi.clearAllMocks();

  demoApi.demoGetAll.mockReturnValue([]);
  demoApi.demoGetById.mockReturnValue(null);

  demoApi.demoCreate.mockImplementation((table, data) => ({
    ID_User: "new-user",
    ...data,
  }));

  demoApi.demoUpdate.mockImplementation((table, id, changes) => ({
    ...createUser({ ID_User: id }),
    ...changes,
  }));

  demoApi.demoDelete.mockReturnValue(null);
});

// --------------------------------------------------
// GET USERS
// --------------------------------------------------

describe("getDemoUsers", () => {
  it("retourne uniquement les utilisateurs PRO", () => {
    demoApi.demoGetAll.mockReturnValue([
      createUser(),
      createUser({
        ID_User: "admin-1",
        Role_User: "ADMIN",
      }),
      createUser({
        ID_User: "client-1",
        Role_User: "CLIENT",
      }),
    ]);

    const result = getDemoUsers();

    expect(result).toHaveLength(1);
    expect(result[0].Role_User).toBe("PRO");
  });

  it("trie les utilisateurs par date décroissante", () => {
    demoApi.demoGetAll.mockReturnValue([
      createUser({
        ID_User: "old",
        Date_User: "2024-01-01",
      }),
      createUser({
        ID_User: "new",
        Date_User: "2025-01-01",
      }),
    ]);

    const result = getDemoUsers();

    expect(result.map((user) => user.ID_User)).toEqual(["new", "old"]);
  });

  it("ne retourne jamais le mot de passe", () => {
    demoApi.demoGetAll.mockReturnValue([createUser()]);

    const result = getDemoUsers();

    expect(result[0]).not.toHaveProperty("Password_Hash_User");
  });

  it("retourne une liste vide sans utilisateur PRO", () => {
    demoApi.demoGetAll.mockReturnValue([createUser({ Role_User: "CLIENT" })]);

    expect(getDemoUsers()).toEqual([]);
  });
});

// --------------------------------------------------
// GET USER
// --------------------------------------------------

describe("getDemoUser", () => {
  it("retourne un utilisateur existant", () => {
    demoApi.demoGetById.mockReturnValue(createUser());

    const result = getDemoUser(userId);

    expect(result.ID_User).toBe(userId);
    expect(result.Email_User).toBe("jean@example.com");
    expect(result).not.toHaveProperty("Password_Hash_User");
  });

  it("refuse un utilisateur inexistant", () => {
    demoApi.demoGetById.mockReturnValue(null);

    expect(() => getDemoUser(userId)).toThrow("Utilisateur non trouvé.");
  });
});

// --------------------------------------------------
// CREATE USER
// --------------------------------------------------

describe("createDemoUser", () => {
  it("crée un utilisateur valide", () => {
    const result = createDemoUser(validUserData);

    expect(demoApi.demoCreate).toHaveBeenCalledWith(
      "T_Users",
      expect.objectContaining({
        Nom_User: "Martin",
        Prenom_User: "Paul",
        Email_User: "paul@example.com",
        Role_User: "PRO",
        Password_Hash_User: "DEMO_PASSWORD",
      }),
    );

    expect(result.ID_User).toBe("new-user");
    expect(result).not.toHaveProperty("Password_Hash_User");
  });

  it("attribue le rôle PRO par défaut", () => {
    const data = { ...validUserData };
    delete data.Role_User;

    createDemoUser(data);

    expect(demoApi.demoCreate).toHaveBeenCalledWith(
      "T_Users",
      expect.objectContaining({
        Role_User: "PRO",
      }),
    );
  });

  it("normalise les espaces et l'adresse email", () => {
    createDemoUser({
      ...validUserData,
      Nom_User: " Martin ",
      Prenom_User: " Paul ",
      Email_User: " PAUL@EXAMPLE.COM ",
    });

    expect(demoApi.demoCreate).toHaveBeenCalledWith(
      "T_Users",
      expect.objectContaining({
        Nom_User: "Martin",
        Prenom_User: "Paul",
        Email_User: "paul@example.com",
      }),
    );
  });

  it("refuse un mot de passe trop court", () => {
    expect(() =>
      createDemoUser({
        ...validUserData,
        Password_Hash_User: "123",
      }),
    ).toThrow("Le mot de passe doit contenir au moins 6 caractères.");
  });

  it("refuse un mot de passe absent", () => {
    const data = { ...validUserData };
    delete data.Password_Hash_User;

    expect(() => createDemoUser(data)).toThrow(
      "Le mot de passe doit contenir au moins 6 caractères.",
    );
  });

  it("refuse un nom absent", () => {
    expect(() =>
      createDemoUser({
        ...validUserData,
        Nom_User: "",
      }),
    ).toThrow("Nom_User est obligatoire.");
  });

  it("refuse un prénom absent", () => {
    expect(() =>
      createDemoUser({
        ...validUserData,
        Prenom_User: "",
      }),
    ).toThrow("Prenom_User est obligatoire.");
  });

  it("refuse une adresse email invalide", () => {
    expect(() =>
      createDemoUser({
        ...validUserData,
        Email_User: "email-invalide",
      }),
    ).toThrow("Adresse email invalide.");
  });

  it("refuse une adresse email déjà utilisée", () => {
    demoApi.demoGetAll.mockReturnValue([
      createUser({
        Email_User: "paul@example.com",
      }),
    ]);

    expect(() => createDemoUser(validUserData)).toThrow(
      "Cette adresse email est déjà utilisée.",
    );
  });

  it("refuse un rôle invalide", () => {
    expect(() =>
      createDemoUser({
        ...validUserData,
        Role_User: "SUPERADMIN",
      }),
    ).toThrow("Rôle utilisateur invalide.");
  });

  it("refuse un champ texte qui n'est pas une chaîne", () => {
    expect(() =>
      createDemoUser({
        ...validUserData,
        Ville_User: 123,
      }),
    ).toThrow("Ville_User doit être une chaîne de caractères.");
  });
});

// --------------------------------------------------
// UPDATE USER
// --------------------------------------------------

describe("updateDemoUser", () => {
  beforeEach(() => {
    demoApi.demoGetById.mockReturnValue(createUser());
  });

  it("modifie un utilisateur existant", () => {
    updateDemoUser(userId, {
      Nom_User: "Nouveau nom",
      Prenom_User: "Nouveau prénom",
      Email_User: "nouveau@example.com",
    });

    expect(demoApi.demoUpdate).toHaveBeenCalledWith(
      "T_Users",
      userId,
      expect.objectContaining({
        Nom_User: "Nouveau nom",
        Prenom_User: "Nouveau prénom",
        Email_User: "nouveau@example.com",
      }),
    );
  });

  it("refuse un utilisateur inexistant", () => {
    demoApi.demoGetById.mockReturnValue(null);

    expect(() => updateDemoUser(userId, validUserData)).toThrow(
      "Utilisateur non trouvé.",
    );
  });

  it("refuse un email déjà utilisé par un autre utilisateur", () => {
    demoApi.demoGetAll.mockReturnValue([
      createUser({
        ID_User: otherUserId,
        Email_User: "autre@example.com",
      }),
    ]);

    expect(() =>
      updateDemoUser(userId, {
        Email_User: "autre@example.com",
      }),
    ).toThrow("Cette adresse email est déjà utilisée.");
  });

  it("autorise de conserver son propre email", () => {
    demoApi.demoGetAll.mockReturnValue([
      createUser({
        ID_User: userId,
        Email_User: "jean@example.com",
      }),
    ]);

    expect(() =>
      updateDemoUser(userId, {
        Email_User: "jean@example.com",
      }),
    ).not.toThrow();
  });

  it("ne modifie pas le mot de passe si le champ est absent", () => {
    updateDemoUser(userId, {
      Nom_User: "Dupont modifié",
    });

    const changes = demoApi.demoUpdate.mock.calls[0][2];

    expect(changes).not.toHaveProperty("Password_Hash_User");
  });

  it("remplace le mot de passe par la valeur DEMO", () => {
    updateDemoUser(userId, {
      Password_Hash_User: "nouveau123",
    });

    expect(demoApi.demoUpdate).toHaveBeenCalledWith(
      "T_Users",
      userId,
      expect.objectContaining({
        Password_Hash_User: "DEMO_PASSWORD",
      }),
    );
  });

  it("refuse un nouveau mot de passe trop court", () => {
    expect(() =>
      updateDemoUser(userId, {
        Password_Hash_User: "123",
      }),
    ).toThrow("Le mot de passe doit contenir au moins 6 caractères.");
  });

  it("ne retourne pas le mot de passe", () => {
    const result = updateDemoUser(userId, {
      Nom_User: "Dupont modifié",
    });

    expect(result).not.toHaveProperty("Password_Hash_User");
  });
});

// --------------------------------------------------
// DELETE USER
// --------------------------------------------------

describe("deleteDemoUser", () => {
  it("supprime un utilisateur existant", () => {
    demoApi.demoGetById.mockReturnValue(createUser());

    const result = deleteDemoUser(userId, otherUserId);

    expect(demoApi.demoDelete).toHaveBeenCalledWith("T_Users", userId);

    expect(result).toEqual({
      message: "Utilisateur supprimé avec succès.",
    });
  });

  it("refuse de supprimer son propre compte", () => {
    expect(() => deleteDemoUser(userId, userId)).toThrow(
      "Vous ne pouvez pas supprimer votre propre compte.",
    );
  });

  it("refuse un utilisateur inexistant", () => {
    demoApi.demoGetById.mockReturnValue(null);

    expect(() => deleteDemoUser(userId, otherUserId)).toThrow(
      "Utilisateur non trouvé.",
    );
  });

  it("refuse de supprimer le dernier administrateur", () => {
    demoApi.demoGetById.mockReturnValue(
      createUser({
        Role_User: "ADMIN",
      }),
    );

    demoApi.demoGetAll.mockReturnValue([
      createUser({
        ID_User: userId,
        Role_User: "ADMIN",
      }),
    ]);

    expect(() => deleteDemoUser(userId, otherUserId)).toThrow(
      "Impossible de supprimer le dernier administrateur.",
    );
  });

  it("autorise la suppression si plusieurs administrateurs existent", () => {
    demoApi.demoGetById.mockReturnValue(
      createUser({
        Role_User: "ADMIN",
      }),
    );

    demoApi.demoGetAll.mockReturnValue([
      createUser({ ID_User: userId, Role_User: "ADMIN" }),
      createUser({ ID_User: otherUserId, Role_User: "ADMIN" }),
    ]);

    expect(() => deleteDemoUser(userId, otherUserId)).not.toThrow();
  });
});

// --------------------------------------------------
// MY PROFILE
// --------------------------------------------------

describe("getDemoMyProfile", () => {
  it("retourne le profil de l'utilisateur connecté", () => {
    demoApi.demoGetById.mockReturnValue(createUser());

    const result = getDemoMyProfile(userId);

    expect(result.user.ID_User).toBe(userId);
    expect(result.user).not.toHaveProperty("Password_Hash_User");
  });

  it("refuse un utilisateur inexistant", () => {
    demoApi.demoGetById.mockReturnValue(null);

    expect(() => getDemoMyProfile(userId)).toThrow("Utilisateur non trouvé.");
  });
});

describe("updateDemoMyProfile", () => {
  beforeEach(() => {
    demoApi.demoGetById.mockReturnValue(createUser());
  });

  it("modifie les informations du profil", () => {
    const result = updateDemoMyProfile(userId, {
      Nom_User: "Nouveau nom",
      Ville_User: "Lyon",
    });

    expect(result.user.Nom_User).toBe("Nouveau nom");

    expect(demoApi.demoUpdate).toHaveBeenCalledWith(
      "T_Users",
      userId,
      expect.objectContaining({
        Nom_User: "Nouveau nom",
        Ville_User: "Lyon",
      }),
    );
  });

  it("ignore les champs non autorisés", () => {
    updateDemoMyProfile(userId, {
      Nom_User: "Dupont",
      Role_User: "ADMIN",
      Password_Hash_User: "nouveau123",
      ID_User: "autre-id",
    });

    const changes = demoApi.demoUpdate.mock.calls[0][2];

    expect(changes.Role_User).toBe("PRO");
    expect(changes.ID_User).toBe(userId);
    expect(changes.Password_Hash_User).toBeUndefined();
  });

  it("refuse une adresse email invalide", () => {
    expect(() =>
      updateDemoMyProfile(userId, {
        Email_User: "email-invalide",
      }),
    ).toThrow("Adresse email invalide.");
  });

  it("refuse un utilisateur inexistant", () => {
    demoApi.demoGetById.mockReturnValue(null);

    expect(() =>
      updateDemoMyProfile(userId, {
        Nom_User: "Dupont",
      }),
    ).toThrow("Utilisateur non trouvé.");
  });
});
