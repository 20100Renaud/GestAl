import { useState } from "react";
import { Link } from "react-router-dom";
import PublicHeader from "../components/headers/PublicHeader.jsx";
import PageHeaderRetour from "../components/headers/PageHeaderRetour";
import Footer from "../components/headers/Footer.jsx";
import Button from "../components/ui/Button.jsx";
import PlanningCalendar from "../components/planning/PlanningCalendar";
import { ArrowRight } from "lucide-react";

// Données temporaires pour tester le calendrier
const DEMO_APPOINTMENTS = [
  {
    id: 1,
    title: "Consultation ostéopathique",
    start: "2026-12-15T09:00:00",
    end: "2026-12-15T10:30:00",
    status: "Confirmé",
    prestation: "Ostéopathie",
    animal: {
      id: 1,
      nom: "Spirit",
      espece: "Cheval",
    },
    proprietaire: {
      id: 1,
      nom: "Dupont Jean",
    },
    lieu: "Cabinet des Érables",
    commentaire: "Suivi locomoteur",
  },
  {
    id: 2,
    title: "Consultation de suivi",
    start: "2026-12-15T11:00:00",
    end: "2026-12-15T12:00:00",
    status: "En_attente",
    prestation: "Suivi",
    animal: {
      id: 2,
      nom: "Oslo",
      espece: "Chien",
    },
    proprietaire: {
      id: 2,
      nom: "Martin Sophie",
    },
    lieu: "Domicile",
  },
  {
    id: 3,
    title: "Consultation",
    start: "2026-12-16T14:00:00",
    end: "2026-12-16T16:00:00",
    status: "Annulé",
    prestation: "Ostéopathie",
    animal: {
      id: 3,
      nom: "Éclipse",
      espece: "Cheval",
    },
    proprietaire: {
      id: 3,
      nom: "Bernard Paul",
    },
    lieu: "Piffonds",
  },
  {
    id: 4,
    title: "Primère visite",
    start: "2026-12-14T14:00:00",
    end: "2026-12-14T16:00:00",
    status: "Réalisé",
    prestation: "Ostéopathie",
    animal: {
      id: 3,
      nom: "Éclipse",
      espece: "Cheval",
    },
    proprietaire: {
      id: 3,
      nom: "Bernard Paul",
    },
    lieu: "Piffonds",
  },
];

export default function Planning() {
  const [appointments] = useState(DEMO_APPOINTMENTS);

  const handleAppointmentClick = (appointment) => {
    console.log("Rendez-vous sélectionné :", appointment);
  };

  const handleSlotClick = (slot) => {
    console.log("Créneau sélectionné :", slot);
    // À connecter ultérieurement au formulaire
    // de création de rendez-vous.
  };

  return (
    <main className="min-h-screen text-blue-950">
      {/* HEADER */}
      <PublicHeader />

      {/* BTN RETOUR */}
      <PageHeaderRetour to="/home" label="Retour à l'accueil" />

      {/* HERO */}
      <section className="min-h-screen overflow-hidden colored-bloc px-6 pb-20 pt-8 border-b border-blue-200">
        <div className="mx-auto max-w-7xl">
          <div className="space-y-6 p-4 md:p-6">
            <PlanningCalendar
              appointments={appointments}
              onAppointmentClick={handleAppointmentClick}
              onSlotClick={handleSlotClick}
              editable={true}
            />
          </div>

          <div className="flex justify-center">
            <Link to="/login">
              <Button variant="dark_blue" className="">
                <ArrowRight size={19} className="mr-2" />
                Prendre rendez-vous
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </main>
  );
}
