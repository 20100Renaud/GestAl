import ProfileTemplate from "../ProfileTemplate";
import ssPhoto from "../../../assets/images/SS/SS_Chat.webp";

export const prestataire = {
  id: "ss",

  prenom: "Sélène",
  nom: "SCHILTZ",
  discipline: "Ostéopathe animalier",

  photo: ssPhoto,

  description: "Présentation du professionnel.",

  accroche: "",
  presentation: [],
  parcours: [],
  specialites: [],
  approche: "",

  consultations: {
    description: "",
    lieu: "En cabinet et en déplacement",
    tel:"07 49 95 45 38",
    mail:"seleneschiltz@gmail.com",
    modalites: "Sur rendez-vous",
    bookingUrl: "/login",
  },
};

export default function SS() {
  return <ProfileTemplate prestataire={prestataire} />;
}
