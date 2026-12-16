import {
  demoGetAll,
  demoGetById,
  demoCreate,
  demoUpdate,
  demoDelete,
} from "./demoApi.js";

const ALLOWED_ROLES = ["ADMIN", "CLIENT", "PRO"];

const SAFE_USER_FIELDS = [
  "ID_User",
  "Role_User",
  "Pratique",
  "Civilite_User",
  "Nom_User",
  "Prenom_User",
  "Email_User",
  "Date_User",
  "Adresse_User",
  "Ville_User",
  "CP_User",
  "Tel_User",
];

function sanitizeUser(user) {
  if (!user) return null;

  return Object.fromEntries(
    SAFE_USER_FIELDS.map((field) => [field, user[field] ?? null]),
  );
}

function validateUser(data, existing = null) {
  const finalData = {
    ...existing,
    ...data,
  };

  for (const field of ["Nom_User", "Prenom_User", "Email_User"]) {
    if (typeof finalData[field] !== "string" || !finalData[field].trim()) {
      throw new Error(`${field} est obligatoire.`);
    }
  }

  const email = finalData.Email_User.trim().toLowerCase();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Adresse email invalide.");
  }

  for (const field of [
    "Civilite_User",
    "Pratique",
    "Nom_User",
    "Prenom_User",
    "Email_User",
    "Adresse_User",
    "Ville_User",
    "CP_User",
    "Tel_User",
  ]) {
    if (
      Object.hasOwn(data, field) &&
      data[field] !== null &&
      typeof data[field] !== "string"
    ) {
      throw new Error(`${field} doit être une chaîne de caractères.`);
    }
  }

  if (
    finalData.Role_User !== undefined &&
    !ALLOWED_ROLES.includes(finalData.Role_User)
  ) {
    throw new Error("Rôle utilisateur invalide.");
  }

  return {
    ...finalData,
    Nom_User: finalData.Nom_User.trim(),
    Prenom_User: finalData.Prenom_User.trim(),
    Email_User: email,
  };
}

function checkDuplicateEmail(email, excludedId = null) {
  const duplicate = demoGetAll("T_Users").find(
    (user) =>
      user.ID_User !== excludedId &&
      user.Email_User?.toLowerCase() === email.toLowerCase(),
  );

  if (duplicate) {
    throw new Error("Cette adresse email est déjà utilisée.");
  }
}

export function getDemoUsers() {
  return demoGetAll("T_Users")
    .filter((user) => user.Role_User === "PRO")
    .sort((a, b) => new Date(b.Date_User || 0) - new Date(a.Date_User || 0))
    .map(sanitizeUser);
}

export function getDemoUser(id) {
  const user = demoGetById("T_Users", id);

  if (!user) {
    throw new Error("Utilisateur non trouvé.");
  }

  return sanitizeUser(user);
}

export function createDemoUser(userData) {
  if (
    typeof userData.Password_Hash_User !== "string" ||
    userData.Password_Hash_User.length < 6
  ) {
    throw new Error("Le mot de passe doit contenir au moins 6 caractères.");
  }

  const validatedData = validateUser(userData);

  checkDuplicateEmail(validatedData.Email_User);

  const user = demoCreate("T_Users", {
    ...validatedData,
    Role_User: validatedData.Role_User ?? "PRO",
    Date_User: new Date().toISOString(),
    // Mot de passe fictif uniquement pour la DEMO.
    Password_Hash_User: "DEMO_PASSWORD",
  });

  return sanitizeUser(user);
}

export function updateDemoUser(id, userData) {
  const existing = demoGetById("T_Users", id);

  if (!existing) {
    throw new Error("Utilisateur non trouvé.");
  }

  const validatedData = validateUser(userData, existing);

  checkDuplicateEmail(validatedData.Email_User, id);

  const changes = {
    ...userData,
    ...validatedData,
  };

  delete changes.Password_Hash_User;

  if (userData.Password_Hash_User !== undefined) {
    if (
      typeof userData.Password_Hash_User !== "string" ||
      userData.Password_Hash_User.length < 6
    ) {
      throw new Error("Le mot de passe doit contenir au moins 6 caractères.");
    }

    changes.Password_Hash_User = "DEMO_PASSWORD";
  }

  return sanitizeUser(demoUpdate("T_Users", id, changes));
}

export function deleteDemoUser(id, currentUserId) {
  if (id === currentUserId) {
    throw new Error("Vous ne pouvez pas supprimer votre propre compte.");
  }

  const user = demoGetById("T_Users", id);

  if (!user) {
    throw new Error("Utilisateur non trouvé.");
  }

  if (user.Role_User === "ADMIN") {
    const adminCount = demoGetAll("T_Users").filter(
      (item) => item.Role_User === "ADMIN",
    ).length;

    if (adminCount <= 1) {
      throw new Error("Impossible de supprimer le dernier administrateur.");
    }
  }

  demoDelete("T_Users", id);

  return { message: "Utilisateur supprimé avec succès." };
}


export function getDemoMyProfile(currentUserId) {
  return {
    user: getDemoUser(currentUserId),
  };
}

export function updateDemoMyProfile(currentUserId, profileData) {
  const existing = demoGetById("T_Users", currentUserId);

  if (!existing) {
    throw new Error("Utilisateur non trouvé.");
  }

  const allowedFields = [
    "Civilite_User",
    "Pratique",
    "Nom_User",
    "Prenom_User",
    "Email_User",
    "Adresse_User",
    "Ville_User",
    "CP_User",
    "Tel_User",
  ];

  const changes = Object.fromEntries(
    Object.entries(profileData).filter(([field]) =>
      allowedFields.includes(field),
    ),
  );

  return {
    user: updateDemoUser(currentUserId, changes),
  };
}

