import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  GraduationCap,
  PawPrint,
  CalendarDays,
  MapPin,
  BriefcaseBusiness,
  CheckCircle2,
  Phone,
  Mail,
} from "lucide-react";

import PublicHeader from "../../components/headers/PublicHeader.jsx";
import Footer from "../../components/headers/Footer.jsx";
import Carousel from "../../components/Carousel";
import Button from "../../components/ui/Button.jsx";

export default function ProfileTemplate({ prestataire }) {
  const {
    id,
    prenom,
    nom,
    discipline,
    accroche,
    presentation,
    parcours,
    specialites = [],
    approche,
    consultations,
  } = prestataire;

  return (
    <main className="min-h-screen bg-white text-blue-950">
      <PublicHeader variant="tologin" />

      {/* HERO */}
      <section className="overflow-hidden bg-blue-50 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/prestataires"
            className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-blue-600 transition hover:text-blue-900"
          >
            <ArrowLeft size={18} />
            Retour aux prestataires
          </Link>

          <div className="grid items-center gap-12 md:grid-cols-2">
            {/* Présentation */}
            <div>
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm text-blue-700">
                <Heart size={17} />
                {discipline}
              </span>

              <h1 className="text-4xl font-bold leading-tight text-blue-950 md:text-5xl">
                {prenom} {nom}
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-blue-700">
                {accroche}
              </p>

              <div className="mt-8">
                <a href="#consultations">
                  <Button variant="dark_blue">
                    Découvrir les consultations
                    <ArrowRight size={18} className="ml-2" />
                  </Button>
                </a>
              </div>
            </div>

            {/* Photo */}
            <div className="flex justify-center">
              <Carousel prestataireId={id} />
            </div>
          </div>
        </div>
      </section>

      {/* PRESENTATION */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <div>
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm text-blue-700">
                <Heart size={17} />À propos
              </span>

              <h2 className="text-3xl font-bold leading-tight text-blue-950 md:text-4xl">
                Faisons connaissance.
              </h2>

              <div className="mt-7 space-y-4 text-base leading-8 text-blue-600">
                {presentation?.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Parcours */}
            <div className="rounded-3xl border border-blue-200 bg-blue-50 p-8">
              <div className="mb-7 flex items-center gap-3">
                <div className="rounded-xl bg-white p-3 text-blue-700">
                  <GraduationCap size={27} />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-blue-950">
                    Mon parcours
                  </h3>
                  <p className="text-sm text-blue-500">
                    Formation et expérience
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {parcours?.map((item, index) => (
                  <div key={index} className="flex gap-3">
                    <CheckCircle2
                      size={20}
                      className="mt-1 shrink-0 text-blue-600"
                    />

                    <p className="text-sm leading-7 text-blue-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPECIALITES */}
      {specialites.length > 0 && (
        <section className="border-y border-blue-100 bg-blue-50 px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <span className="text-sm font-medium text-blue-500">
                Mon expertise
              </span>

              <h2 className="mt-3 text-3xl font-bold text-blue-950 md:text-4xl">
                Mes spécialités
              </h2>

              <p className="mx-auto mt-4 max-w-xl leading-7 text-blue-600">
                Découvrez les domaines dans lesquels je peux accompagner votre
                animal.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {specialites.map((specialite, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-blue-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-4 inline-flex rounded-xl bg-blue-50 p-3 text-blue-700">
                    <PawPrint size={25} />
                  </div>

                  <h3 className="font-semibold text-blue-950">{specialite}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* APPROCHE */}
      {approche && (
        <section className="px-6 py-20 md:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm text-blue-700">
              <Heart size={17} />
              Ma philosophie
            </span>

            <h2 className="text-3xl font-bold text-blue-950 md:text-4xl">
              Une approche centrée sur le bien-être animal.
            </h2>

            <p className="mt-7 text-base leading-8 text-blue-600">{approche}</p>
          </div>
        </section>
      )}

      {/* CONSULTATIONS */}
      {consultations && (
        <section
          id="consultations"
          className="border-t border-blue-200 bg-blue-50 px-6 py-20 md:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm text-blue-700">
                  <CalendarDays size={17} />
                  Consultations
                </span>

                <h2 className="text-3xl font-bold leading-tight text-blue-950 md:text-4xl">
                  Organisons une consultation.
                </h2>

                <p className="mt-6 leading-8 text-blue-600">
                  {consultations.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {consultations.bookingUrl && (
                    <a href={consultations.bookingUrl}>
                      <Button variant="dark_blue">
                        Prendre rendez-vous
                        <ArrowRight size={18} className="ml-2" />
                      </Button>
                    </a>
                  )}

                  <Link to="/prestataires">
                    <Button variant="clear_blue">Voir les prestataires</Button>
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl border border-blue-200 bg-white p-8 shadow-sm">
                <h3 className="mb-6 text-xl font-bold text-blue-950">
                  Informations pratiques
                </h3>

                <div className="space-y-6">
                  {consultations.lieu && (
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                        <MapPin size={23} />
                      </div>

                      <div>
                        <p className="font-semibold text-blue-950">
                          Lieu de consultation
                        </p>
                        <p className="mt-1 text-sm leading-6 text-blue-500">
                          {consultations.lieu}
                        </p>
                      </div>
                    </div>
                  )}

                  {consultations.tel && (
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                        <Phone size={23} />
                      </div>

                      <div>
                        <p className="font-semibold text-blue-950">
                          Par téléphone
                        </p>
                        <p className="mt-1 text-sm leading-6 text-blue-500">
                          {consultations.tel}
                        </p>
                      </div>
                    </div>
                  )}

                  {consultations.mail && (
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                        <Mail size={23} />
                      </div>

                      <div>
                        <p className="font-semibold text-blue-950">
                          Par courriel
                        </p>
                        <p className="mt-1 text-sm leading-6 text-blue-500">
                          {consultations.mail}
                        </p>
                      </div>
                    </div>
                  )}

                  {consultations.modalites && (
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                        <BriefcaseBusiness size={23} />
                      </div>

                      <div>
                        <p className="font-semibold text-blue-950">Modalités</p>
                        <p className="mt-1 text-sm leading-6 text-blue-500">
                          {consultations.modalites}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FOOTER */}
      <Footer />
    </main>
  );
}
