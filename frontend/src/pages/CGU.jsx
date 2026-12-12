import LegalDocument from "./LegalDocument.jsx";
import cguText from "../data/CGU_text.txt?raw";

export default function CGU() {
  return (
    <LegalDocument
      title="Conditions Générales d'Utilisation"
      description="Les présentes conditions définissent les modalités d'accès et d'utilisation de GestAL, les droits et obligations des administrateurs, professionnels et clients, ainsi que les règles applicables aux services proposés."
      text={cguText}
    />
  );
}
