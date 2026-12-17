import { getAll, getById, insert, update, remove } from "./demoSeed.js";

export function demoFindOne(table, predicate) {
  return getAll(table).find(predicate) ?? null;
}

function getIdField(table) {
  const fields = {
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

  if (!fields[table]) {
    throw new Error(`Table inconnue : ${table}`);
  }

  return fields[table];
}

export function demoGetAll(table) {
  return getAll(table);
}

export function demoGetById(table, id) {
  return getById(table, id, getIdField(table));
}

export function demoCreate(table, data) {
  return insert(table, data);
}

export function demoUpdate(table, id, data) {
  return update(table, id, data);
}

export function demoDelete(table, id) {
  return remove(table, id);
}

export function demoFind(table, predicate) {
  return getAll(table).filter(predicate);
}
