// frontend/src/demo/demoAuth.js
import { DEMO_AUTH_KEY } from "../config.js";
import { getAll } from "./demoSeed.js";

// --------------------------------------------------
// UTILISATEUR CONNECTÉ
// --------------------------------------------------

export function getDemoUser() {
  const authData = localStorage.getItem(DEMO_AUTH_KEY);

  if (!authData || authData === "false") {
    return null;
  }

  // Compatibilité avec l'ancien système DEMO
  if (authData === "true") {
    const admin = getAll("T_Users").find((user) => user.Role_User === "ADMIN");

    return admin
      ? {
          ...admin,
          role: admin.Role_User,
        }
      : null;
  }

  try {
    const session = JSON.parse(authData);

    const user = getAll("T_Users").find(
      (item) => String(item.ID_User) === String(session.ID_User),
    );

    if (!user) return null;

    return {
      ...user,
      role: user.Role_User,
    };
  } catch {
    return null;
  }
}

// --------------------------------------------------
// AUTHENTIFICATION
// --------------------------------------------------

export function isDemoAuthenticated() {
  return getDemoUser() !== null;
}

// --------------------------------------------------
// CONNEXION
// --------------------------------------------------

export function demoLogin(email, password) {
  const normalizedEmail = email.trim().toLowerCase();

  const users = getAll("T_Users");

  const user = users.find(
    (item) => item.Email_User?.trim().toLowerCase() === normalizedEmail,
  );

  if (!user) {
    throw new Error("Identifiants de démonstration incorrects.");
  }

  const isValidPassword = user.Password_Hash_User === password;

  if (!isValidPassword) {
    throw new Error("Identifiants de démonstration incorrects.");
  }

  const session = {
    ID_User: user.ID_User,
  };

  localStorage.setItem(DEMO_AUTH_KEY, JSON.stringify(session));

  return {
    ...user,
    role: user.Role_User,
  };
}

// --------------------------------------------------
// DÉCONNEXION
// --------------------------------------------------

export function demoLogout() {
  localStorage.removeItem(DEMO_AUTH_KEY);
}
