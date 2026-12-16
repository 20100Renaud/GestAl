import { demoGetById, demoFind, demoUpdate } from "./demoApi.js";

export function recalculateDemoPrestationAmount(prestationId) {
  const prestation = demoGetById("T_Prestations", prestationId);

  if (!prestation) {
    throw new Error("Prestation non trouvée");
  }

  const deplacement = demoGetById("T_Deplacements", prestation.ID_Deplacement);

  if (!deplacement) {
    throw new Error("Déplacement non trouvé");
  }

  const consultations = demoFind(
    "T_Consultations",
    (consultation) => consultation.ID_Prestation === prestationId,
  );

  const montantDeplacement = Number(deplacement.Montant_Deplacement);

  const montantConsultations = consultations.reduce((total, consultation) => {
    const tarif = demoGetById("T_Tarifs", consultation.ID_Tarif);

    if (!tarif) {
      throw new Error("Tarif de consultation introuvable");
    }

    const montantTarif = Number(tarif.Montant_Tarif);
    const quantite = Number(consultation.Quantite_Consultation);

    return total + montantTarif * quantite;
  }, 0);

  const remise = Number(prestation.Remise_Prestation ?? 0);

  const montantFinal = Math.max(
    0,
    montantDeplacement + montantConsultations - remise,
  );

  return demoUpdate("T_Prestations", prestationId, {
    Montant_Prestation: montantFinal,
  });
}
