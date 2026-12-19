import { Link } from "react-router-dom";
import PublicHeader from "../components/headers/PublicHeader.jsx";
import Footer from "../components/headers/Footer.jsx";
import Button from "../components/ui/Button.jsx";
import {
  CalendarCheck,
  PawPrint,
  Users,
  Wallet,
  ClipboardList,
  ChartNoAxesCombined,
  FileText,
  ShieldCheck,
  Heart,
  UserRound,
  CalendarDays,
  BriefcaseBusiness,
  Clock,
  CheckCircle2,
  FileUser,
  List,
} from "lucide-react";

const professionalFeatures = [
  {
    icon: ClipboardList,
    title: "Prestations",
    description: "Gérez vos prestations, vos tarifs et votre activité.",
  },
  {
    icon: Users,
    title: "Propriétaires",
    description: "Gérez les fiches et les coordonnées de vos clients.",
  },
  {
    icon: PawPrint,
    title: "Animaux",
    description:
      "Centralisez les informations et les dossiers des animaux suivis.",
  },
  {
    icon: CalendarCheck,
    title: "Consultations",
    description: "Organisez et retrouvez facilement toutes vos consultations.",
  },
  {
    icon: Wallet,
    title: "Paiements",
    description:
      "Gardez une vue claire sur vos règlements et votre suivi financier.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Tableau de bord",
    description:
      "Retrouvez une vision globale de votre activité professionnelle.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen text-blue-950">
      {/* HEADER */}
      <PublicHeader />

      {/* HERO */}
      <section className="overflow-hidden colored-bloc px-6 pb-20 pt-8 md:py-28 border-b border-blue-200">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 md:grid-cols-2">
            {/* Présentation */}
            <div>
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm text-blue-700">
                <ShieldCheck size={17} />
                La plateforme dédiée au soin animalier
              </span>

              <h1 className="max-w-2xl text-4xl font-bold leading-tight text-blue-950 md:text-5xl lg:text-6xl">
                Simplifier vos consultations
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-blue-700">
                GestAL est une plateforme pensée pour accompagner les
                propriétaires dans le suivi et la gestion de la santé de leurs
                animaux, tout en facilitant les échanges avec les professionnels
                animaliers.
              </p>

              {/* Boutons de navigation */}
              <div className="mt-9 flex gap-4 justify-center">
                <a href="#espace-client">
                  <Button variant="clear_blue">
                    Propriétaires
                    <PawPrint size={19} className="ml-2" />
                  </Button>
                </a>
                
                <a href="#espace-pro">
                  <Button variant="dark_blue">
                    Professionnels
                    <BriefcaseBusiness size={19} className="ml-2" />
                  </Button>
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center sm:justify-center gap-x-6 gap-y-3 text-sm text-blue-500">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-blue-600" />
                  Gestion centralisée
                </div>

                <div className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-blue-600" />
                  Espaces indépendants
                </div>

                <div className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-blue-600" />
                  Prise de rendez-vous
                </div>
              </div>
            </div>

            {/* Illustration GestAL */}
            <div className="hidden sm:flex justify-center">
              <div className="w-full max-w-md rounded-3xl border border-blue-200 bg-white p-4 sm:p-8 shadow-lg">
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-blue-400">Bienvenue sur</p>
                    <h2 className="text-3xl font-bold text-blue-950">GestAL</h2>
                  </div>

                  <div className="rounded-2xl bg-blue-50 p-4 text-blue-800">
                    <PawPrint size={42} />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="rounded-xl bg-blue-50 p-5">
                    <a
                      href="#espace-client"
                      className="flex items-center gap-4"
                    >
                      <div className="rounded-lg bg-white p-3 text-blue-700">
                        <UserRound size={25} />
                      </div>
                      <div>
                        <p className="font-semibold text-blue-950">
                          Espace client
                        </p>
                        <p className="text-sm text-blue-500">
                          Gérez vos consultations
                        </p>
                      </div>
                    </a>
                  </div>

                  <div className="rounded-xl bg-blue-50 p-5">
                    <a href="#espace-pro" className="flex items-center gap-4">
                      <div className="rounded-lg bg-white p-3 text-blue-700">
                        <BriefcaseBusiness size={25} />
                      </div>
                      <div>
                        <p className="font-semibold text-blue-950">
                          Espace professionnel
                        </p>
                        <p className="text-sm text-blue-500">
                          Pilotez votre activité
                        </p>
                      </div>
                    </a>
                  </div>

                  <div className="rounded-xl border border-blue-100 p-5">
                    <div className="flex items-center gap-4">
                      <div className="rounded-lg bg-blue-50 p-3 text-blue-700">
                        <Heart size={25} />
                      </div>
                      <div>
                        <p className="font-semibold text-blue-950">
                          Au service du bien-être animal
                        </p>
                        <p className="text-sm text-blue-500">
                          Une plateforme pensée pour tous
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ESPACE CLIENT */}
      <section
        id="espace-client"
        className="scroll-mt-6 sm:scroll-mt-18 px-6 py-20 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Présentation client */}
            <div className="lg:order-2">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm text-blue-700">
                <Heart size={17} />
                Espace dédié aux propriétaires
              </span>

              <h2 className="max-w-xl text-3xl font-bold leading-tight text-blue-950 md:text-4xl">
                Votre espace personnel, pensé pour vous et vos animaux.
              </h2>

              <p className="mt-6 max-w-xl text-base leading-7 text-blue-600">
                GestAL vous permet de retrouver facilement les informations
                mises à votre disposition par votre professionnel et de suivre
                les consultations de vos animaux.
              </p>

              <p className="hidden sm:block mt-4 max-w-xl text-sm leading-7 text-blue-500">
                En un seul endroit, vous pouvez concerver vos historiques,
                prendre un rendez-vous et gérer vos données.
              </p>

              <div className="flex flex-col items-center">
                <div className="flex flex-col sm:flex-row items-center gap-4 mb-2 mt-16">
                  <Link to="/prestataires">
                    <Button variant="dark_blue" className="">
                      <List size={19} className="mr-2" />
                      Liste des prestataires
                    </Button>
                  </Link>

                  <Link to="/Planning">
                    <Button variant="clear_blue">
                      <CalendarDays size={19} className="mr-2" />
                      Voir l'agenda
                    </Button>
                  </Link>
                </div>

                <p className="text-sm text-blue-500 italic">
                  Accès est gratuit pour les propriétaires.
                </p>
              </div>
            </div>

            {/* Illustration client */}
            <div className="flex justify-center">
              <div className="w-full max-w-md rounded-3xl border border-blue-200 bg-blue-50 p-4 sm:p-4 sm:p-8">
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-blue-400">
                      Votre espace personnel
                    </p>
                    <h3 className="text-2xl font-bold text-blue-950">
                      Propriétaire
                    </h3>
                  </div>

                  <div className="rounded-xl bg-white p-4 text-blue-800">
                    <UserRound size={34} />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="rounded-xl bg-white p-5 shadow-sm">
                    <div className="flex items-center gap-4">
                      <FileUser size={25} className="text-blue-700" />
                      <div>
                        <p className="font-semibold text-blue-950">
                          Mes informations
                        </p>
                        <p className="text-sm text-blue-500">
                          Mettez à jour vos coordonnées
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl bg-white p-5 shadow-sm">
                    <div className="flex items-center gap-4">
                      <PawPrint size={25} className="text-blue-700" />
                      <div>
                        <p className="font-semibold text-blue-950">
                          Mes animaux
                        </p>
                        <p className="text-sm text-blue-500">
                          Retrouvez leurs informations
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl bg-white p-5 shadow-sm">
                    <div className="flex items-center gap-4">
                      <FileText size={25} className="text-blue-700" />
                      <div>
                        <p className="font-semibold text-blue-950">
                          Mes comptes rendus
                        </p>
                        <p className="text-sm text-blue-500">
                          Consultez vos documents
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl bg-white p-5 shadow-sm">
                    <div className="flex items-center gap-4">
                      <CalendarDays size={25} className="text-blue-700" />
                      <div>
                        <p className="font-semibold text-blue-950">
                          Mes rendez-vous
                        </p>
                        <p className="text-sm text-blue-500">
                          Choisir le lieu ou le prestataire
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ESPACE PROFESSIONNEL */}
      <section
        id="espace-pro"
        className="scroll-mt-6 md:scroll-mt-18 border border-blue-200 colored-bloc px-6 py-20 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Présentation professionnelle */}
            <div>
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm text-blue-700">
                <BriefcaseBusiness size={17} />
                Espace dédié aux professionnels
              </span>

              <h2 className="max-w-xl text-3xl font-bold leading-tight text-blue-950 md:text-4xl">
                Centralisez la gestion de votre activité professionnelle.
              </h2>

              <p className="mt-6 max-w-xl text-base leading-7 text-blue-600">
                GestAL centralise les outils essentiels à votre activité pour
                vous permettre de consacrer davantage de temps à vos
                consultations et à vos patients.
              </p>

              <div className="hidden sm:grid mt-4 gap-1">
                {professionalFeatures.map((feature) => {
                  const Icon = feature.icon;

                  return (
                    <div
                      key={feature.title}
                      className="flex gap-2 rounded-xl border border-blue-200 bg-white p-2 transition hover:-translate-y-1 hover:shadow-md"
                    >
                      <div className="inline-flex rounded-lg bg-blue-50 p-3 text-blue-800">
                        <Icon size={24} />
                      </div>
                      <div className="">
                        <h3 className="font-semibold text-blue-950">
                          {feature.title}
                        </h3>

                        <p className="text-sm leading-6 text-blue-500">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Illustration professionnelle */}
            <div className="flex justify-center">
              <div className="w-full max-w-md rounded-3xl border border-blue-200 bg-white p-4 sm:p-8 shadow-sm">
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-blue-400">Votre activité</p>
                    <h3 className="text-2xl font-bold text-blue-950">
                      GestAL Pro
                    </h3>
                  </div>

                  <div className="rounded-xl bg-blue-50 p-4 text-blue-800">
                    <BriefcaseBusiness size={35} />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="rounded-xl bg-blue-50 p-5">
                    <div className="flex items-center gap-4">
                      <CalendarCheck size={25} className="text-blue-700" />
                      <div>
                        <p className="font-semibold text-blue-950">Planning</p>
                        <p className="text-sm text-blue-500">
                          Organisez vos consultations
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl bg-blue-50 p-5">
                    <div className="flex items-center gap-4">
                      <Users size={25} className="text-blue-700" />
                      <div>
                        <p className="font-semibold text-blue-950">
                          Gestion des clients
                        </p>
                        <p className="text-sm text-blue-500">
                          Centralisez vos dossiers
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl bg-blue-50 p-5">
                    <div className="flex items-center gap-4">
                      <Wallet size={25} className="text-blue-700" />
                      <div>
                        <p className="font-semibold text-blue-950">
                          Suivi financier
                        </p>
                        <p className="text-sm text-blue-500">
                          Suivez vos règlements
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl bg-blue-50 p-5">
                    <div className="flex items-center gap-4">
                      <Clock size={25} className="text-blue-700" />
                      <div>
                        <p className="font-semibold text-blue-950">
                          Organisation
                        </p>
                        <p className="text-sm text-blue-500">
                          Gagnez du temps au quotidien
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-6">
        <div className="flex flex-col items-center gap-4 mx-auto max-w-7xl ">
          <div className="flex flex-wrap gap-4">
            <Link to="/cgu">
              <Button variant="dark_blue">
                <FileText size={18} className="mr-2" />
                Consulter les CGU
              </Button>
            </Link>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link to="/politique-confidentialite">
              <Button variant="dark_blue">
                <FileText size={18} className="mr-2" />
                Politique de confidentialité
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
