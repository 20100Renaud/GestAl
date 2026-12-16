import ProfileTemplate from "../ProfileTemplate";
import ssPhoto from "../../../assets/images/SS/SS_Chat.webp";

export const prestataire = {
  id: "ss",

  prenom: "Sélène",
  nom: "SCHILTZ",
  discipline: "Ostéopathe animalier",

  photo: ssPhoto,

  description: "Présentation du professionnel.",
  numero: "Numero Ordinal - OA2499",
  accroche: "",
  presentation: [],
  parcours: [],
  specialites: [],
  approche: "",

  consultations: {
    description:
      "Les chevaux sont uniquement manipulés à domicile alors que les chiens, chats et NAC sont préferablement vus en cabinet afin d'avoir une meilleure approche de l'animal en limitant le stress et la territorialité.\n\n" +
      "Je vous accueille sur rendez-vous à Piffonds du mardi au samedi.",
    lieu: "En cabinet et en déplacement",
    tel: "07 49 95 45 38",
    mail: "seleneschiltz@gmail.com",
    modalites: "Sur rendez-vous",
    bookingUrl: "/login",
  },
};

export default function SS() {
  return <ProfileTemplate prestataire={prestataire} />;
}
