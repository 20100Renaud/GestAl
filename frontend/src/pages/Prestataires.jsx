import { Link } from "react-router-dom";
import { ArrowRight, Users, Heart } from "lucide-react";

import PublicHeader from "../components/headers/PublicHeader.jsx";
import PageHeaderRetour from "../components/headers/PageHeaderRetour";
import Footer from "../components/headers/Footer.jsx";

import { prestataires } from "./profiles";

export default function Prestataires() {
  return (
    <main className="min-h-screen text-blue-950">
      <PublicHeader />
      {/* BTN RETOUR */}
      <PageHeaderRetour to="/home" label="Retour à l'accueil" />

      {/* HERO */}
      <section className="colored-bloc px-6 py-6 border-b border-blue-200">
        <div className="mx-auto max-w-7xl">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm text-blue-700">
            <Heart size={17} />
            Notre équipe
          </span>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
            Des professionnels engagés pour le bien-être animal.
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-blue-700">
            Découvrez les professionnels qui composent notre cabinet de
            consultations. Chacun met ses compétences et son savoir-faire au
            service de vos animaux.
          </p>

          <div className="mt-8 flex items-center gap-3 text-sm text-blue-600">
            <Users size={19} />
            {prestataires.length} professionnels à votre écoute
          </div>
        </div>
      </section>

      {/* PRESTATAIRES */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap justify-center gap-8">
            {prestataires.map((prestataire) => (
              <Link
                key={prestataire.id}
                to={`/prestataires/${prestataire.id}`}
                className="group w-full max-w-[340px] flex-none overflow-hidden rounded-3xl border border-blue-200 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="aspect-[4/5] overflow-hidden bg-blue-50">
                  <img
                    src={prestataire.photo}
                    alt={`${prestataire.prenom} ${prestataire.nom}`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                    {prestataire.discipline}
                  </span>

                  <h3 className="mt-4 text-xl font-bold text-blue-950">
                    {prestataire.prenom} {prestataire.nom}
                  </h3>

                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-blue-500">
                    {prestataire.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 font-semibold text-blue-700 transition group-hover:gap-3">
                    Découvrir le profil
                    <ArrowRight size={18} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
