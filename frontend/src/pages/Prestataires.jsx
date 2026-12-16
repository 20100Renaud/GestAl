import { Link } from "react-router-dom";
import { ArrowRight, Users, Heart, Route } from "lucide-react";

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

          <div className="mt-7 max-w-2xl text-base leading-8 text-blue-700">
            <p>
              Découvrez les professionnels qui composent notre cabinet de
              consultations. Chacun met ses compétences et son savoir-faire au
              service de vos animaux.
            </p>
            <p>
              En cas d'urgences, n'hésitez pas à contacter votre vétérinaire.
            </p>
          </div>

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

                  <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 mt-3 text-sm font-medium text-blue-700">
                    {prestataire.numero}
                  </span>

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

      {/* PARCOURS */}
      <section className="colored-bloc border-b border-blue-200 px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          {/* INTRODUCTION */}
          <div className="mx-auto mb-20 max-w-3xl text-center">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm text-blue-700">
              <Route size={17} />
              Parcours de santé
            </span>

            <h2 className="text-3xl font-bold leading-tight text-blue-950 md:text-5xl">
              Vous faites beaucoup pour votre animal,
              <span className="text-blue-600"> merci pour lui.</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-blue-700 md:text-lg">
              Ici, nous allons voir comment optimiser la coordination entre les
              différents professionnels qui s’occupent de lui. Chaque
              intervention a sa place dans son parcours de santé.
            </p>
          </div>

          {/* DEFINITION DE L'OSTEOPATHIE ANIMALE */}
          <div className="mx-auto mb-20 max-w-5xl">
            <div className="overflow-hidden rounded-3xl border border-blue-200 bg-white shadow-sm">
              <div className="border-b border-blue-100 bg-blue-50 px-8 py-7 md:px-10">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-blue-700">
                    <Heart size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wider text-blue-500">
                      Cadre réglementaire
                    </p>
                    <h3 className="mt-1 text-2xl font-bold text-blue-950">
                      Définition de l'ostéopathie animale
                    </h3>
                  </div>
                </div>
              </div>

              <div className="p-8 md:p-10">
                <p className="leading-8 text-blue-800">
                  On entend par « acte d'ostéopathie animale » les manipulations
                  ayant pour seul but de prévenir ou de traiter des troubles
                  fonctionnels du corps de l'animal, à l'exclusion des
                  pathologies organiques qui nécessitent une intervention
                  thérapeutique, médicale, chirurgicale, médicamenteuse ou par
                  agents physiques.
                </p>

                <p className="mt-5 leading-8 text-blue-800">
                  Ces manipulations sont musculo-squelettiques et myo-fasciales,
                  exclusivement manuelles et externes.
                </p>

                <div className="my-8 h-px bg-blue-100" />

                <h4 className="text-lg font-bold text-blue-950">
                  Les modalités d'intervention
                </h4>

                <p className="mt-4 leading-8 text-blue-800">
                  Pour la prise en charge de ces troubles fonctionnels, les
                  personnes réalisant des actes d'ostéopathie animale effectuent
                  des actes de manipulations et mobilisations non
                  instrumentales, directes et indirectes, non forcées.
                </p>

                {/* POINTS CLES */}
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-blue-50 p-5">
                    <p className="font-semibold text-blue-950">
                      Une pratique manuelle
                    </p>
                    <p className="mt-2 text-sm leading-6 text-blue-600">
                      Des manipulations exclusivement manuelles et externes.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-blue-50 p-5">
                    <p className="font-semibold text-blue-950">
                      Une approche fonctionnelle
                    </p>
                    <p className="mt-2 text-sm leading-6 text-blue-600">
                      Prévenir ou traiter les troubles fonctionnels, sans se
                      substituer à la médecine vétérinaire.
                    </p>
                  </div>
                </div>

                {/* REFERENCE JURIDIQUE */}
                <div className="mt-8 border-t border-blue-100 pt-6">
                  <p className="text-sm leading-7 text-blue-500">
                    Définition issue de l'article R.243-6 du Code rural et de la
                    pêche maritime (CRPM).
                  </p>

                  <a
                    href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000034451012/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-500"
                  >
                    Consulter le texte réglementaire
                    <ArrowRight size={16} />
                  </a>

                  <p className="mt-4 text-xs leading-6 text-blue-400">
                    L'exercice de l'ostéopathie animale par les personnes non
                    vétérinaires est soumis aux conditions prévues par l'article
                    L.243-3, 12° du CRPM, notamment l'inscription sur la liste
                    tenue par l'Ordre national des vétérinaires.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* FRISE CHRONOLOGIQUE */}
          <div className="relative mx-auto max-w-5xl">
            {/* LIGNE CENTRALE DESKTOP */}
            <div className="absolute bottom-10 left-1/2 top-10 hidden w-px -translate-x-1/2 bg-blue-300 md:block" />

            {/* ETAPE 1 : PIEDS */}
            <div className="relative mb-16 grid items-center gap-8 md:grid-cols-2 md:gap-16">
              <div className="overflow-hidden rounded-3xl border border-blue-200 bg-white shadow-sm">
                <div className="p-7">
                  <span className="text-sm font-semibold text-blue-500">
                    SUIVI RÉGULIER
                  </span>
                  <h3 className="mt-2 text-2xl font-bold text-blue-950">
                    Les pieds
                  </h3>
                  <p className="mt-4 leading-8 text-blue-600">
                    Pour les animaux à sabots, le suivi est réalisé 6 à 12 fois
                    par an en fonction du type de pratique. Pour les chiens et
                    les chats, le soin des pieds inclut surtout la vérification
                    des griffes et la propreté des coussinets.
                  </p>
                </div>
              </div>

              <div className="hidden items-center justify-start md:flex">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-blue-600 text-lg font-bold text-white shadow-md">
                  01
                </div>
                <div className="ml-5">
                  <p className="font-bold text-blue-950">L'entretien</p>
                  <p className="mt-1 text-sm text-blue-600">
                    Préserver le confort et la locomotion.
                  </p>
                </div>
              </div>

              <div className="absolute -left-3 top-8 flex h-9 w-9 items-center justify-center rounded-full border-4 border-white bg-blue-600 text-xs font-bold text-white shadow md:hidden">
                01
              </div>
            </div>

            {/* ETAPE 2 : DENTS */}
            <div className="relative mb-16 grid items-center gap-8 md:grid-cols-2 md:gap-16">
              <div className="order-2 hidden items-center justify-end md:flex">
                <div className="mr-5 text-right">
                  <p className="font-bold text-blue-950">Le contrôle</p>
                  <p className="mt-1 text-sm text-blue-600">
                    Anticiper la séance d'ostéopathie.
                  </p>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-blue-600 text-lg font-bold text-white shadow-md">
                  02
                </div>
              </div>

              <div className="order-1 rounded-3xl border border-blue-200 bg-white p-8 shadow-sm md:col-start-2">
                <span className="text-sm font-semibold text-blue-500">
                  1 À 2 FOIS PAR AN
                </span>
                <h3 className="mt-2 text-2xl font-bold text-blue-950">
                  Les dents
                </h3>
                <p className="mt-4 leading-8 text-blue-600">
                  Un contrôle dentaire est généralement réalisé une à deux fois
                  par an en fonction de l'âge et des éventuels problèmes. Il est
                  conseillé de planifier cette intervention avant la séance
                  d'ostéopathie, car les troubles dentaires peuvent influencer
                  le résultat des tests.
                </p>
              </div>

              <div className="absolute -left-3 top-8 flex h-9 w-9 items-center justify-center rounded-full border-4 border-white bg-blue-600 text-xs font-bold text-white shadow md:hidden">
                02
              </div>
            </div>

            {/* ETAPE 3 : OSTEOPATHIE ET SHIATSU */}
            <div className="relative mb-16 grid items-center gap-8 md:grid-cols-2 md:gap-16">
              <div className="rounded-3xl border border-blue-200 bg-white p-8 shadow-sm">
                <span className="text-sm font-semibold text-blue-500">
                  SELON LES BESOINS
                </span>
                <h3 className="mt-2 text-2xl font-bold text-blue-950">
                  Le shiatsu
                </h3>
                <p className="mt-4 leading-8 text-blue-600">
                  Le shiatsu et l'ostéopathie sont complémentaires. Leur ordre
                  d'application dépend avant tout de l'animal et de vos
                  observations. Vos thérapeutes pourront aussi vous guider pour
                  choisir la meilleure approche au cas par cas.
                </p>
              </div>

              <div className="hidden items-center md:flex">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-blue-600 text-lg font-bold text-white shadow-md">
                  03
                </div>
                <div className="ml-5">
                  <p className="font-bold text-blue-950">
                    Les pratiques complémentaires
                  </p>
                  <p className="mt-1 text-sm text-blue-600">
                    Adapter les soins à chaque animal.
                  </p>
                </div>
              </div>

              <div className="absolute -left-3 top-8 flex h-9 w-9 items-center justify-center rounded-full border-4 border-white bg-blue-600 text-xs font-bold text-white shadow md:hidden">
                03
              </div>
            </div>

            {/* PAUSE */}
            <div className="relative mb-16 flex justify-center">
              <div className="z-10 max-w-xl rounded-3xl border border-blue-200 bg-blue-50 px-8 py-6 text-center">
                <p className="text-sm font-bold uppercase tracking-wider text-blue-600">
                  Temps de récupération
                </p>
                <p className="mt-2 text-3xl font-bold text-blue-950">
                  2 à 3 semaines
                </p>
                <p className="mt-2 text-sm leading-6 text-blue-600">
                  Ces séances demandent du temps et de l'énergie à l'animal pour
                  assimiler les effets. Il est donc essentiel de laisser un
                  intervalle entre chaque pratique.
                </p>
              </div>
            </div>

            {/* ETAPE 4 : MASSAGE */}
            <div className="relative grid items-center gap-8 md:grid-cols-2 md:gap-16">
              <div className="order-2 hidden items-center justify-end md:flex">
                <div className="mr-5 text-right">
                  <p className="font-bold text-blue-950">La détente</p>
                  <p className="mt-1 text-sm text-blue-600">
                    Accompagner le travail réalisé.
                  </p>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-blue-600 text-lg font-bold text-white shadow-md">
                  04
                </div>
              </div>

              <div className="order-1 rounded-3xl border border-blue-200 bg-white p-8 shadow-sm md:col-start-2">
                <span className="text-sm font-semibold text-blue-500">
                  APRÈS L'OSTÉOPATHIE
                </span>
                <h3 className="mt-2 text-2xl font-bold text-blue-950">
                  Le massage
                </h3>
                <p className="mt-4 leading-8 text-blue-600">
                  Privilégiez un massage après la séance d'ostéopathie, sauf si
                  le suivi est très régulier.
                </p>
              </div>

              <div className="absolute -left-3 top-8 flex h-9 w-9 items-center justify-center rounded-full border-4 border-white bg-blue-600 text-xs font-bold text-white shadow md:hidden">
                04
              </div>
            </div>
          </div>

          {/* CONCLUSION */}
          <div className="mx-auto mt-20 max-w-3xl rounded-3xl border border-blue-200 bg-white p-8 text-center shadow-sm md:p-12">
            <Heart className="mx-auto mb-5 text-blue-600" size={32} />
            <h3 className="text-2xl font-bold text-blue-950">
              Un parcours adapté à chaque animal
            </h3>
            <p className="mt-4 leading-8 text-blue-600">
              Chaque animal est unique. N'hésitez pas à échanger avec les
              différents professionnels qui l'accompagnent afin de coordonner au
              mieux les interventions et de respecter ses besoins.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
