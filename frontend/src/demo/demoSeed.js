import { DEMO_STORAGE_KEY, DEMO_VERSION, DEMO_AUTH_KEY } from "../config.js";

// --------------------------------------------------
// EMPTY DATABASE
// --------------------------------------------------

export const EMPTY_DATABASE = {
  T_Users: [],
  T_Proprietaires: [],
  T_Animaux: [],
  T_Prestations: [],
  T_Consultations: [],
  T_Zonages: [],
  T_Consultation_Zonages: [],
  T_Paiements: [],
  T_Tarifs: [],
  T_Deplacements: [],
};



export const DEMO_DATABASE = {
  ...EMPTY_DATABASE,

  // ==================================================
  // UTILISATEURS
  // ==================================================

  T_Users: [
    {
      ID_User: "demo-admin-001",
      Role_User: "ADMIN",
      Pratique: "Ostéopathie animale",
      Civilite_User: "Madame",
      Nom_User: "DEMO",
      Prenom_User: "Administrateur",
      Email_User: "admin@gestal-demo.fr",
      Password_Hash_User: "demo",
      Date_User: "2026-01-01T00:00:00.000Z",
      Adresse_User: "12 rue des Lilas",
      Ville_User: "Nantes",
      CP_User: "44000",
      Tel_User: "0600000001",
      Siret_User: null,
    },
    {
      ID_User: "demo-pro-001",
      Role_User: "PRO",
      Pratique: "Ostéopathie animale",
      Civilite_User: "Monsieur",
      Nom_User: "MARTIN",
      Prenom_User: "Thomas",
      Email_User: "thomas.martin@gestal-demo.fr",
      Password_Hash_User: "demo",
      Date_User: "2026-01-02T00:00:00.000Z",
      Adresse_User: "8 rue des Chênes",
      Ville_User: "Nantes",
      CP_User: "44100",
      Tel_User: "0600000002",
      Siret_User: "12345678900011",
    },
    {
      ID_User: "demo-client-001",
      Role_User: "CLIENT",
      Pratique: null,
      Civilite_User: "Madame",
      Nom_User: "DURAND",
      Prenom_User: "Sophie",
      Email_User: "sophie.durand@gestal-demo.fr",
      Password_Hash_User: "demo",
      Date_User: "2026-01-03T00:00:00.000Z",
      Adresse_User: "15 avenue Victor Hugo",
      Ville_User: "Rezé",
      CP_User: "44400",
      Tel_User: "0600000003",
      Siret_User: null,
    },
  ],

  // ==================================================
  // PROPRIETAIRES
  // ==================================================

  T_Proprietaires: [
    {
      ID_Proprietaire: "demo-proprietaire-001",
      ID_User: "demo-pro-001",
      Date_User: "2026-01-05T00:00:00.000Z",
      Raison_sociale: "Particulier",
      Etablissement: null,
      Siret_Proprietaire: null,
      Civilite_Proprietaire: "Madame",
      Nom_Proprietaire: "DURAND",
      Prenom_Proprietaire: "Sophie",
      Email_Proprietaire: "sophie.durand@gestal-demo.fr",
      Adresse_Proprietaire: "15 avenue Victor Hugo",
      Ville_Proprietaire: "Rezé",
      CP_Proprietaire: "44400",
      Tel_Proprietaire: "0600000003",
      Commentaire_Proprietaire: "Propriétaire habituée du cabinet.",
    },
    {
      ID_Proprietaire: "demo-proprietaire-002",
      ID_User: "demo-pro-001",
      Date_User: "2026-01-08T00:00:00.000Z",
      Raison_sociale: "Particulier",
      Etablissement: null,
      Siret_Proprietaire: null,
      Civilite_Proprietaire: "Monsieur",
      Nom_Proprietaire: "LEFEBVRE",
      Prenom_Proprietaire: "Marc",
      Email_Proprietaire: "marc.lefebvre@gestal-demo.fr",
      Adresse_Proprietaire: "22 rue du Moulin",
      Ville_Proprietaire: "Vertou",
      CP_Proprietaire: "44120",
      Tel_Proprietaire: "0600000004",
      Commentaire_Proprietaire: "Nouveau propriétaire.",
    },
  ],

  // ==================================================
  // ANIMAUX
  // ==================================================

  T_Animaux: [
    {
      ID_Animal: "demo-animal-001",
      ID_Proprietaire: "demo-proprietaire-001",
      Nom_Animal: "Bella",
      Genre_Animal: "Cheval",
      Race_Animal: "Selle Français",
      Date_Naissance_Animal: "2018-04-15T00:00:00.000Z",
      Memo_Animal: "Jument de sport. Suivi régulier.",
      Sexe_Animal: "Femelle",
    },
    {
      ID_Animal: "demo-animal-002",
      ID_Proprietaire: "demo-proprietaire-001",
      Nom_Animal: "Oscar",
      Genre_Animal: "Chien",
      Race_Animal: "Berger Australien",
      Date_Naissance_Animal: "2021-06-10T00:00:00.000Z",
      Memo_Animal: "Chien actif pratiquant l'agility.",
      Sexe_Animal: "Mâle",
    },
    {
      ID_Animal: "demo-animal-003",
      ID_Proprietaire: "demo-proprietaire-002",
      Nom_Animal: "Luna",
      Genre_Animal: "Cheval",
      Race_Animal: "Arabe",
      Date_Naissance_Animal: "2016-09-20T00:00:00.000Z",
      Memo_Animal: "Jument de loisir.",
      Sexe_Animal: "Femelle",
    },
  ],

  // ==================================================
  // DEPLACEMENTS
  // ==================================================

  T_Deplacements: [
    {
      ID_Deplacement: "demo-deplacement-001",
      ID_User: "demo-pro-001",
      Annee_Deplacement: 2026,
      Denomination_Deplacement: "Déplacement secteur proche",
      Montant_Deplacement: 15,
    },
    {
      ID_Deplacement: "demo-deplacement-002",
      ID_User: "demo-pro-001",
      Annee_Deplacement: 2026,
      Denomination_Deplacement: "Déplacement secteur éloigné",
      Montant_Deplacement: 35,
    },
  ],

  // ==================================================
  // TARIFS
  // ==================================================

  T_Tarifs: [
    {
      ID_Tarif: "demo-tarif-001",
      ID_User: "demo-pro-001",
      Annee_Tarif: 2026,
      Denomination_Tarif: "Consultation cheval",
      Montant_Tarif: 75,
    },
    {
      ID_Tarif: "demo-tarif-002",
      ID_User: "demo-pro-001",
      Annee_Tarif: 2026,
      Denomination_Tarif: "Consultation chien",
      Montant_Tarif: 55,
    },
    {
      ID_Tarif: "demo-tarif-003",
      ID_User: "demo-pro-001",
      Annee_Tarif: 2026,
      Denomination_Tarif: "Consultation de suivi",
      Montant_Tarif: 65,
    },
  ],

  // ==================================================
  // ZONAGES
  // ==================================================

  T_Zonages: [
    {
      ID_Zonage: "demo-zonage-001",
      Nom_Zonage: "C",
      Position_Zonage: "3",
      Orientation_Zonage: "D",
      Technique_Zonage: "Articulaire",
    },
    {
      ID_Zonage: "demo-zonage-002",
      Nom_Zonage: "C",
      Position_Zonage: "3",
      Orientation_Zonage: "D",
      Technique_Zonage: "Tissulaire",
    },
    {
      ID_Zonage: "demo-zonage-003",
      Nom_Zonage: "Bassin",
      Position_Zonage: "",
      Orientation_Zonage: "",
      Technique_Zonage: "Fascia",
    },
    {
      ID_Zonage: "demo-zonage-004",
      Nom_Zonage: "Rein",
      Position_Zonage: "",
      Orientation_Zonage: "G",
      Technique_Zonage: "Viscérale",
    },
  ],

  // ==================================================
  // PRESTATIONS
  // ==================================================

  T_Prestations: [
    {
      ID_Prestation: "demo-prestation-001",
      ID_Proprietaire: "demo-proprietaire-001",
      ID_Lieu: "demo-proprietaire-001",
      ID_Deplacement: "demo-deplacement-001",
      Date_Prestation: "2026-02-10T10:00:00.000Z",
      Remise_Prestation: 0,
      Montant_Prestation: 130,
    },
    {
      ID_Prestation: "demo-prestation-002",
      ID_Proprietaire: "demo-proprietaire-002",
      ID_Lieu: "demo-proprietaire-002",
      ID_Deplacement: "demo-deplacement-002",
      Date_Prestation: "2026-02-15T14:00:00.000Z",
      Remise_Prestation: 5,
      Montant_Prestation: 70,
    },
  ],

  // ==================================================
  // CONSULTATIONS
  // ==================================================

  T_Consultations: [
    {
      ID_Consultation: "demo-consultation-001",
      ID_Prestation: "demo-prestation-001",
      ID_Animal: "demo-animal-001",
      ID_Tarif: "demo-tarif-001",
      Quantite_Consultation: 1,
      Motif_Consultation: "Bilan ostéopathique",
      Description_Consultation:
        "Bilan général. Travail sur les cervicales et le bassin.",
      Commentaire_Consultation: "Jument coopérative pendant la séance.",
      Preconisation_Consultation: "Repos relatif pendant 48 heures.",
      Date_Edition_Consultation: "2026-02-10T11:00:00.000Z",
    },
    {
      ID_Consultation: "demo-consultation-002",
      ID_Prestation: "demo-prestation-001",
      ID_Animal: "demo-animal-002",
      ID_Tarif: "demo-tarif-002",
      Quantite_Consultation: 1,
      Motif_Consultation: "Suivi locomoteur",
      Description_Consultation: "Travail tissulaire et articulaire.",
      Commentaire_Consultation: null,
      Preconisation_Consultation: "Reprise progressive de l'activité.",
      Date_Edition_Consultation: "2026-02-10T11:30:00.000Z",
    },
    {
      ID_Consultation: "demo-consultation-003",
      ID_Prestation: "demo-prestation-002",
      ID_Animal: "demo-animal-003",
      ID_Tarif: "demo-tarif-001",
      Quantite_Consultation: 1,
      Motif_Consultation: "Consultation de suivi",
      Description_Consultation:
        "Contrôle de la mobilité générale et du bassin.",
      Commentaire_Consultation:
        "Amélioration constatée depuis la dernière séance.",
      Preconisation_Consultation: "Contrôle dans trois mois.",
      Date_Edition_Consultation: "2026-02-15T15:00:00.000Z",
    },
  ],

  // ==================================================
  // ASSOCIATIONS CONSULTATIONS / ZONAGES
  // ==================================================

  T_Consultation_Zonages: [
    {
      ID_Consultation_Zonage: "demo-cz-001",
      ID_Consultation: "demo-consultation-001",
      ID_Zonage: "demo-zonage-001",
      Commentaire_Zonage: "Restriction de mobilité.",
    },
    {
      ID_Consultation_Zonage: "demo-cz-002",
      ID_Consultation: "demo-consultation-001",
      ID_Zonage: "demo-zonage-002",
      Commentaire_Zonage: "Tensions musculaires associées.",
    },
    {
      ID_Consultation_Zonage: "demo-cz-003",
      ID_Consultation: "demo-consultation-001",
      ID_Zonage: "demo-zonage-003",
      Commentaire_Zonage: "Travail fascial.",
    },
    {
      ID_Consultation_Zonage: "demo-cz-004",
      ID_Consultation: "demo-consultation-003",
      ID_Zonage: "demo-zonage-004",
      Commentaire_Zonage: "Zone de tension viscérale.",
    },
  ],

  // ==================================================
  // PAIEMENTS
  // ==================================================

  T_Paiements: [
    {
      ID_Paiement: "demo-paiement-001",
      ID_Prestation: "demo-prestation-001",
      Date_Paiement: "2026-02-10T12:00:00.000Z",
      Date_Encaissement: "2026-02-10T12:00:00.000Z",
      Date_Declaration: "2026-02-28T00:00:00.000Z",
      Montant_Paiement: 130,
      Moyen_Paiement: "Carte bancaire",
      E_Reporting_Paiement: true,
      E_Facture_Paiement: false,
      E_Other_Paiement: false,
    },
    {
      ID_Paiement: "demo-paiement-002",
      ID_Prestation: "demo-prestation-002",
      Date_Paiement: "2026-02-15T16:00:00.000Z",
      Date_Encaissement: "2026-02-15T16:00:00.000Z",
      Date_Declaration: null,
      Montant_Paiement: 70,
      Moyen_Paiement: "Espèces",
      E_Reporting_Paiement: false,
      E_Facture_Paiement: true,
      E_Other_Paiement: false,
    },
  ],
};



// --------------------------------------------------
// ID FIELDS
// --------------------------------------------------

const ID_FIELDS = {
  T_Users: "ID_User",
  T_Proprietaires: "ID_Proprietaire",
  T_Animaux: "ID_Animal",
  T_Prestations: "ID_Prestation",
  T_Consultations: "ID_Consultation",
  T_Zonages: "ID_Zonage",
  T_Consultation_Zonages: "ID_Consultation_Zonage",
  T_Paiements: "ID_Paiement",
  T_Tarifs: "ID_Tarif",
  T_Deplacements: "ID_Deplacement",
};

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

function cloneData(data) {
  return structuredClone(data);
}

function getIdField(table) {
  const field = ID_FIELDS[table];

  if (!field) {
    throw new Error(`Table inconnue : ${table}`);
  }

  return field;
}

function normalizeId(id) {
  return String(id);
}

function validateSeedData(seedData) {
  if (!seedData || typeof seedData !== "object" || Array.isArray(seedData)) {
    throw new Error("Données de démonstration invalides.");
  }

  for (const table of Object.keys(ID_FIELDS)) {
    if (!Array.isArray(seedData[table])) {
      throw new Error(`Table DEMO invalide : ${table}`);
    }

    const idField = getIdField(table);
    const ids = new Set();

    for (const record of seedData[table]) {
      if (!record || typeof record !== "object" || Array.isArray(record)) {
        throw new Error(`Enregistrement invalide dans ${table}.`);
      }

      const id = record[idField];

      if (id === undefined || id === null || String(id).trim() === "") {
        throw new Error(`Identifiant manquant dans ${table}.`);
      }

      const normalizedId = normalizeId(id);

      if (ids.has(normalizedId)) {
        throw new Error(`Identifiant dupliqué dans ${table}.`);
      }

      ids.add(normalizedId);
    }
  }

  return true;
}

function saveDatabase(database) {
  try {
    localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(database));
  } catch (error) {
    console.error("Erreur sauvegarde base DEMO :", error);

    throw new Error("Impossible de sauvegarder les données de démonstration.");
  }
}

// --------------------------------------------------
// LOAD DATABASE
// --------------------------------------------------

function loadDatabase() {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);

    if (!raw) return null;

    const database = JSON.parse(raw);

    if (!database || database.version !== DEMO_VERSION || !database.tables) {
      return null;
    }

    validateSeedData(database.tables);

    return database;
  } catch (error) {
    console.error("Erreur chargement base DEMO :", error);

    return null;
  }
}

// --------------------------------------------------
// INITIALIZE DATABASE
// --------------------------------------------------

export function initializeDatabase(seedData = EMPTY_DATABASE) {
  const existing = loadDatabase();

  if (existing) {
    return existing;
  }

  validateSeedData(seedData);

  // Une ancienne base ne doit pas conserver une
  // authentification devenue incompatible.
  try {
    localStorage.removeItem(DEMO_AUTH_KEY);

    const database = {
      version: DEMO_VERSION,
      tables: cloneData(seedData),
    };

    saveDatabase(database);

    return database;
  } catch (error) {
    console.error("Erreur initialisation DEMO :", error);
    throw error;
  }
}

// --------------------------------------------------
// GET DATABASE
// --------------------------------------------------

export function getDatabase() {
  const database = loadDatabase();

  if (!database) {
    throw new Error(
      "La base DEMO n'est pas initialisée ou doit être réinitialisée.",
    );
  }

  return database;
}

// --------------------------------------------------
// GET ALL
// --------------------------------------------------

export function getAll(table) {
  getIdField(table);

  const database = getDatabase();

  return database.tables[table];
}

// --------------------------------------------------
// GET BY ID
// --------------------------------------------------

export function getById(table, id, idField = getIdField(table)) {
  getIdField(table);

  if (id === undefined || id === null) {
    return null;
  }

  return (
    getAll(table).find(
      (record) => normalizeId(record[idField]) === normalizeId(id),
    ) ?? null
  );
}

// --------------------------------------------------
// INSERT
// --------------------------------------------------

export function insert(table, record) {
  const database = getDatabase();

  const idField = getIdField(table);

  if (!record || typeof record !== "object" || Array.isArray(record)) {
    throw new Error("Enregistrement invalide.");
  }

  const id = record[idField] ?? crypto.randomUUID();

  if (
    database.tables[table].some(
      (item) => normalizeId(item[idField]) === normalizeId(id),
    )
  ) {
    throw new Error("Cet identifiant existe déjà.");
  }

  const newRecord = {
    ...record,
    [idField]: id,
  };

  database.tables[table].push(newRecord);

  saveDatabase(database);

  return newRecord;
}

// --------------------------------------------------
// UPDATE
// --------------------------------------------------

export function update(table, id, changes) {
  const database = getDatabase();

  const idField = getIdField(table);

  if (!changes || typeof changes !== "object" || Array.isArray(changes)) {
    throw new Error("Données de modification invalides.");
  }

  const index = database.tables[table].findIndex(
    (record) => normalizeId(record[idField]) === normalizeId(id),
  );

  if (index === -1) {
    throw new Error("Enregistrement introuvable.");
  }

  const updatedRecord = {
    ...database.tables[table][index],
    ...changes,
    [idField]: database.tables[table][index][idField],
  };

  database.tables[table][index] = updatedRecord;

  saveDatabase(database);

  return updatedRecord;
}

// --------------------------------------------------
// DELETE
// --------------------------------------------------

export function remove(table, id) {
  const database = getDatabase();

  const idField = getIdField(table);

  const records = database.tables[table];

  const index = records.findIndex(
    (record) => normalizeId(record[idField]) === normalizeId(id),
  );

  if (index === -1) {
    throw new Error("Enregistrement introuvable.");
  }

  const [deletedRecord] = records.splice(index, 1);

  saveDatabase(database);

  return deletedRecord;
}

// --------------------------------------------------
// RESET DATABASE
// --------------------------------------------------

export function resetDatabase(seedData = EMPTY_DATABASE) {
  validateSeedData(seedData);

  const database = {
    version: DEMO_VERSION,
    tables: cloneData(seedData),
  };

  saveDatabase(database);

  return database;
}

// --------------------------------------------------
// RESET DEMO APPLICATION
// --------------------------------------------------

export function resetDemoApplication(seedData = EMPTY_DATABASE) {
  const database = resetDatabase(seedData);

  localStorage.removeItem(DEMO_AUTH_KEY);

  return database;
}
