import LegalDocument from "./LegalDocument.jsx";
import privacyText from "../data/PolitiqueConfidentialite_text.txt?raw";

export default function PolitiqueConfidentialite() {
  return (
    <LegalDocument
      title="Politique de confidentialité"
      description="Découvrez comment GestAL collecte, utilise, conserve et protège vos données personnelles, ainsi que les droits dont vous disposez conformément au RGPD."
      text={privacyText}
    />
  );
}
