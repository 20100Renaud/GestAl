import { Link } from "react-router-dom";
import PublicHeader from "../components/headers/PublicHeader.jsx";
import PageHeaderRetour from "../components/headers/PageHeaderRetour";
import Footer from "../components/headers/Footer.jsx";
import Button from "../components/ui/Button.jsx";
import { ArrowRight } from "lucide-react";

export default function Planning() {
  return (
    <main className="min-h-screen text-blue-950">
      {/* HEADER */}
      <PublicHeader />

      {/* BTN RETOUR */}
      <PageHeaderRetour to="/home" label="Retour à l'accueil" />

      {/* HERO */}
      <section className="min-h-screen overflow-hidden colored-bloc px-6 pb-20 pt-8 md:py-28 border-b border-blue-200">
        <div className="mx-auto max-w-7xl">
          <div>Planning</div>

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
