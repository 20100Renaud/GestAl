import { Link } from "react-router-dom";

import PublicHeader from "../components/headers/PublicHeader.jsx";
import PageHeaderRetour from "../components/headers/PageHeaderRetour";
import Footer from "../components/headers/Footer.jsx";
import { prestataires } from "./profiles";
import {
  ArrowRight,
  Users,
  Heart,
  HeartPulse,
  Route,
  Footprints,
  ToothbrushSparkles,
  Icon,
  Hand,
  Clock,
  BookOpenText,
  Repeat,
  Star,
  CalendarSync,
  Stethoscope,
} from "lucide-react";
import { yinYang, handGear } from "@lucide/lab";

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

            <h2 className="text-4xl font-bold leading-tight text-blue-950 md:text-5xl">
              Vous faites beaucoup pour votre animal, merci pour lui.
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
                    <BookOpenText size={24} />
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

          {/* INTERVENTIONS ET SOINS */}
          <div className="mx-auto max-w-6xl ">
            <div className="mb-12 text-center ">
              <h3 className="text-2xl font-bold text-blue-950 md:text-3xl">
                Les interventions et les soins
              </h3>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-blue-600">
                Pour favoriser le bien-être de votre animal, chaque intervention
                doit être adaptée à ses besoins et respecter un temps de
                récupération. Voici quelques repères pour organiser son suivi.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 mb-8 items-stretch">
              {/* URGENCE */}
              <div className="flex flex-col h-full">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
                    <HeartPulse size={23} strokeWidth={1.25} />
                  </span>
                  <div>
                    <h4 className="text-xl font-bold text-blue-950">Urgence</h4>
                    <p className="text-sm text-blue-500">
                      La priorité : la santé de votre animal
                    </p>
                  </div>
                </div>

                <div className="flex-1 rounded-2xl border border-blue-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-2 text-xl font-bold text-blue-950">
                    <Stethoscope />
                    Le vétérinaire
                  </div>

                  <p className="mt-3 text-sm leading-7 text-blue-600">
                    En cas de douleur, de blessure, de changement de
                    comportement ou de tout signe inquiétant, contactez votre
                    vétérinaire. Son avis est prioritaire sur toute autre
                    intervention.
                  </p>

                  <div className="mt-5 space-y-3 border-t border-blue-100 pt-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-blue-500">Fréquence</span>
                      <span className="font-semibold text-blue-950">
                        Selon les besoins médicaux
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-blue-500">
                        Temps de repos indicatif
                      </span>
                      <span className="font-semibold text-blue-950">
                        24 h à 3 mois
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* RECOMMANDÉ */}
              <div className="flex flex-col h-full">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-700">
                    <Star size={23} strokeWidth={1.25} />
                  </span>
                  <div>
                    <h4 className="text-xl font-bold text-blue-950">
                      Recommandé
                    </h4>
                    <p className="text-sm text-blue-500">
                      Un accompagnement régulier du bien-être
                    </p>
                  </div>
                </div>

                <div className="flex-1 rounded-2xl border border-blue-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                  <div className="flex items-center gap-2 text-xl font-bold text-blue-950">
                    <Hand size={23} />
                    Le massage
                  </div>

                  <p className="mt-3 text-sm leading-7 text-blue-600">
                    Le massage accompagne la détente et le confort musculaire de
                    l'animal. Il peut s'intégrer dans un suivi régulier, en
                    fonction de ses besoins.
                  </p>

                  <div className="mt-5 space-y-3 border-t border-blue-100 pt-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-blue-500">Fréquence</span>
                      <span className="font-semibold text-blue-950">
                        1 fois par mois
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-blue-500">Repos</span>
                      <span className="font-semibold text-blue-950">
                        24 à 48 h
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ENTRETIEN */}
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <CalendarSync size={23} strokeWidth={1.25} />
                </span>
                <div>
                  <h4 className="text-xl font-bold text-blue-950">Entretien</h4>
                  <p className="text-sm text-blue-500">
                    L'entretien indispensable au quotidien
                  </p>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {/* DENTS */}
                <div className="rounded-2xl border border-blue-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                  <div className="flex items-center gap-2 text-xl font-bold text-blue-950">
                    <ToothbrushSparkles size={23} />
                    Les dents
                  </div>
                  <p className="mt-3 text-sm leading-7 text-blue-600">
                    Le suivi dentaire permet de surveiller la santé
                    bucco-dentaire de l'animal et de détecter d'éventuels
                    problèmes.
                  </p>
                  <div className="mt-5 space-y-3 border-t border-blue-100 pt-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-blue-500">Fréquence</span>
                      <span className="font-semibold text-blue-950">
                        1 à 2 fois par an
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-blue-500">Repos</span>
                      <span className="font-semibold text-blue-950">
                        24 h à 5 jours
                      </span>
                    </div>
                  </div>
                </div>

                {/* LES PIEDS */}
                <div className="rounded-2xl border border-blue-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                  <div className="flex items-center gap-2 text-xl font-bold text-blue-950">
                    <Footprints size={23} />
                    Les pieds
                  </div>

                  <p className="mt-3 text-sm leading-7 text-blue-600">
                    L'entretien des sabots est essentiel pour préserver le
                    confort, l'équilibre et la locomotion. Pour les animaux à
                    pelotes plantaires (chiens et les chats) le soin des pieds
                    incluent surtout la vérification des griffes et la propreté
                    des coussinets.
                  </p>

                  <div className="mt-5 space-y-3 border-t border-blue-100 pt-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-blue-500">Fréquence</span>
                      <span className="font-semibold text-blue-950">
                        Toutes les 4 à 8 semaines
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-blue-500">Repos</span>
                      <span className="font-semibold text-blue-950">
                        24 h à 5 jours
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* PREVENTION */}
            <div className="my-8">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                  <Clock size={23} strokeWidth={1.25} />
                </span>
                <div>
                  <h4 className="text-xl font-bold text-blue-950">
                    Prévention
                  </h4>
                  <p className="text-sm text-blue-500">
                    Des interventions ponctuelles
                  </p>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {/* SHIATSU */}
                <div className="rounded-2xl border border-blue-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                  <div className="flex items-center gap-2 text-xl font-bold text-blue-950">
                    <Icon iconNode={yinYang} size={23} />
                    Le shiatsu
                  </div>
                  <p className="mt-3 text-sm leading-7 text-blue-600">
                    Une pratique manuelle de bien-être qui s'inscrit dans
                    l'accompagnement global de l'animal.
                  </p>
                  <div className="mt-5 space-y-3 border-t border-blue-100 pt-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-blue-500">Fréquence</span>
                      <span className="font-semibold text-blue-950">
                        1 fois par an
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-blue-500">Repos</span>
                      <span className="font-semibold text-blue-950">
                        3 semaines
                      </span>
                    </div>
                  </div>
                </div>

                {/* OSTEOPATHIE */}
                <div className="rounded-2xl border border-blue-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                  <div className="flex items-center gap-2 text-xl font-bold text-blue-950">
                    <Icon iconNode={handGear} size={23} />
                    L'ostéopathie
                  </div>
                  <p className="mt-3 text-sm leading-7 text-blue-600">
                    Elle vise à prévenir ou accompagner certains troubles
                    fonctionnels et s'intègre dans le parcours de santé de
                    l'animal.
                  </p>
                  <div className="mt-5 space-y-3 border-t border-blue-100 pt-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-blue-500">Fréquence</span>
                      <span className="font-semibold text-blue-950">
                        1 fois par an
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-blue-500">Repos</span>
                      <span className="font-semibold text-blue-950">
                        2 semaines
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* NOTE IMPORTANTE */}
            <div className="mt-10 rounded-2xl border border-blue-200 bg-blue-50 p-6">
              <div className="flex gap-3">
                <Clock className="mt-1 shrink-0 text-blue-700" size={22} />
                <div>
                  <h4 className="font-bold text-blue-950">
                    Respecter le temps de récupération
                  </h4>
                  <p className="mt-2 text-sm leading-7 text-blue-700">
                    Les fréquences et temps de repos présentés sont des repères
                    indicatifs. Ils doivent être adaptés à l'âge, à l'état de
                    santé, à l'activité et aux réactions de chaque animal. En
                    cas de doute, demandez conseil au vétérinaire ou au
                    professionnel concerné.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CONCLUSION */}
          <div className="mx-auto mt-20 max-w-3xl rounded-3xl border border-blue-200 bg-white p-8 text-center shadow-sm md:p-12">
            <Repeat className="mx-auto mb-5 text-blue-600" size={32} />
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
