import { Navigate, Route, Routes } from "react-router-dom";

import { useAuth } from "./context/AuthContext.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import PublicLayout from "./components/layout/PublicLayout.jsx";
import Layout from "./components/layout/Layout.jsx";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Prestataires from "./pages/Prestataires.jsx";
import Planning from "./pages/Planning.jsx";


import MJ from "./pages/profiles/pages/MJ.jsx";
import SS from "./pages/profiles/pages/SS.jsx";
import CGU from "./pages/CGU.jsx";
import PolitiqueConfidentialite from "./pages/PolitiqueConfidentialite.jsx";


import Dashboard from "./pages/Dashboard.jsx";
import Users from "./pages/Users.jsx";
import Consultations from "./pages/Consultations.jsx";
import Proprietaires from "./pages/Proprietaires.jsx";
import Animaux from "./pages/Animaux.jsx";
import Paiements from "./pages/Paiements.jsx";
import Tarifs from "./pages/Tarifs.jsx";
import Deplacements from "./pages/Deplacements.jsx";
import Zonages from "./pages/Zonages.jsx";
import Prestations from "./pages/Prestations.jsx";
import NotFound from "./pages/NotFound.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import BackToTop from "./components/BackToTop.jsx";

export default function App() {
  const { isAuthenticated, user } = useAuth();

  const defaultPath = user?.role === "ADMIN" ? "/users" : "/dashboard";

  return (
    <>
      <ScrollToTop />
      <BackToTop />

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

        {/* Conditions générales */}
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
    </>
  );
}
