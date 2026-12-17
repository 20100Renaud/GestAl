import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import { useAuth } from "./context/AuthContext.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import PublicLayout from "./components/layout/PublicLayout.jsx";
import Layout from "./components/layout/Layout.jsx";

import ScrollToTop from "./components/ScrollToTop.jsx";
import BackToTop from "./components/BackToTop.jsx";

// Pages publiques
const Home = lazy(() => import("./pages/Home.jsx"));
const Login = lazy(() => import("./pages/Login.jsx"));
const Prestataires = lazy(() => import("./pages/Prestataires.jsx"));
const Planning = lazy(() => import("./pages/Planning.jsx"));

const MJ = lazy(() => import("./pages/profiles/pages/MJ.jsx"));
const SS = lazy(() => import("./pages/profiles/pages/SS.jsx"));

const CGU = lazy(() => import("./pages/CGU.jsx"));
const PolitiqueConfidentialite = lazy(
  () => import("./pages/PolitiqueConfidentialite.jsx"),
);

// Pages privées
const Dashboard = lazy(() => import("./pages/Dashboard.jsx"));
const Users = lazy(() => import("./pages/Users.jsx"));
const Consultations = lazy(() => import("./pages/Consultations.jsx"));
const Proprietaires = lazy(() => import("./pages/Proprietaires.jsx"));
const Animaux = lazy(() => import("./pages/Animaux.jsx"));
const Paiements = lazy(() => import("./pages/Paiements.jsx"));
const Tarifs = lazy(() => import("./pages/Tarifs.jsx"));
const Deplacements = lazy(() => import("./pages/Deplacements.jsx"));
const Zonages = lazy(() => import("./pages/Zonages.jsx"));
const Prestations = lazy(() => import("./pages/Prestations.jsx"));

const NotFound = lazy(() => import("./pages/NotFound.jsx"));

function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="text-sm text-gray-500">Chargement...</div>
    </div>
  );
}

export default function App() {
  const { isAuthenticated, user } = useAuth();

  const defaultPath = user?.role === "ADMIN" ? "/users" : "/dashboard";

  return (
    <>
      <ScrollToTop />
      <BackToTop />

      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Origine */}
          <Route path="/" element={<Navigate to="/home" replace />} />

          {/* Publiques */}
          <Route
            path="/home"
            element={
              isAuthenticated ? (
                <Navigate to={defaultPath} replace />
              ) : (
                <PublicLayout>
                  <Home />
                </PublicLayout>
              )
            }
          />

          <Route
            path="/prestataires"
            element={
              <PublicLayout>
                <Prestataires />
              </PublicLayout>
            }
          />

          <Route
            path="/planning"
            element={
              <PublicLayout>
                <Planning />
              </PublicLayout>
            }
          />

          <Route
            path="/prestataires/mj"
            element={
              <PublicLayout>
                <MJ />
              </PublicLayout>
            }
          />

          <Route
            path="/prestataires/ss"
            element={
              <PublicLayout>
                <SS />
              </PublicLayout>
            }
          />

          {/* Connexion */}
          <Route
            path="/login"
            element={
              isAuthenticated ? (
                <Navigate to={defaultPath} replace />
              ) : (
                <PublicLayout>
                  <Login />
                </PublicLayout>
              )
            }
          />

          {/* Documents légaux */}
          <Route path="/cgu" element={<CGU />} />

          <Route
            path="/politique-confidentialite"
            element={<PolitiqueConfidentialite />}
          />

          {/* Routes protégées */}
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/consultations" element={<Consultations />} />
              <Route path="/prestations" element={<Prestations />} />
              <Route path="/proprietaires" element={<Proprietaires />} />
              <Route path="/animaux" element={<Animaux />} />
              <Route path="/paiements" element={<Paiements />} />
              <Route path="/tarifs" element={<Tarifs />} />
              <Route path="/deplacements" element={<Deplacements />} />
              <Route path="/zonages" element={<Zonages />} />
              <Route path="/users" element={<Users />} />
            </Route>
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}
