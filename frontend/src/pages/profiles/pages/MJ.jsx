import ProfileTemplate from "../ProfileTemplate";
import mjPhoto from "../../../assets/images/MJ/Marilyne.webp";

export const prestataire = {
  id: "mj",

  prenom: "Marilyne",
  nom: "JOBERT",
  discipline: "Ostéopathe animalier",
  numero : "Numero Ordinal - OA100",
  photo: mjPhoto,

  description:
    "Accompagner votre animal vers un meilleur équilibre et un bien-être durable.",

  accroche:
    "Je regroupe toutes les informations disponibles pour votre animal : vos observations, sa façon de se déplacer, j'effectue des tests de mobilité des différentes structures… J’établis un schéma fonctionnel duquel ressortent les interventions à réaliser pour l’aider au mieux. Ces interventions sont uniquement manuelles.",

  presentation: [
    "Passionnée par les animaux depuis mon enfance, j'ai toujours souhaité faire de leur bien-être une priorité.",
    "Aujourd'hui, j'accompagne les animaux et leurs propriétaires grâce à une approche attentive et individualisée.",
  ],

  parcours: [
    "Dilpomée et pratitienne d'Ostéopathie animal depuis 2012",
    "Pratitienne depuis plus de 14 ans",
    "Principalement chevaux, chiens, chats, Nac..",
  ],

  specialites: ["Chiens", "Chats", "Chevaux"],

  approche:
    "Chaque animal est unique. Mon approche repose sur l'écoute, l'observation et l'adaptation de chaque consultation à ses besoins.",

  consultations: {
    description:
      "Les chevaux sont uniquement manipulés à domicile alors que les chiens, chats et NAC sont préferablement vus en cabinet afin d'avoir une meilleure approche de l'animal en limitant le stress et la territorialité.\n\n" +
      "Je vous accueille sur rendez-vous à Piffonds du mardi au samedi et à St-Martin-du-Tertre le vendredi.",
    lieu: "En cabinet et en déplacement",
    tel: "06 60 53 14 55",
    mail: "eqcaetio@gmail.com",
    modalites: "Sur rendez-vous.",
    bookingUrl: "/login",
  },
};

export default function MJ() {
  return <ProfileTemplate prestataire={prestataire} />;
}
