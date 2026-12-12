import { Navigate, Route, Routes } from "react-router-dom";

import { useAuth } from "./context/AuthContext.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Layout from "./components/layout/Layout.jsx";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import CGU from "./pages/CGU.jsx";
import PolitiqueConfidentialite from "./pages/PolitiqueConfidentialite.jsx";
import Prestataires from "./pages/Prestataires.jsx";
import MJ from "./pages/profiles/pages/MJ.jsx";
import SS from "./pages/profiles/pages/SS.jsx";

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

export default function App() {
  const { isAuthenticated, user } = useAuth();

  const defaultPath = user?.role === "ADMIN" ? "/users" : "/dashboard";

  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Origine */}
        <Route path="/" element={<Navigate to="/home" replace />} />

        {/* Accueil public */}
        <Route
          path="/home"
          element={
            isAuthenticated ? <Navigate to={defaultPath} replace /> : <Home />
          }
        />

        {/* Connexion */}
        <Route
          path="/login"
          element={
            isAuthenticated ? <Navigate to={defaultPath} replace /> : <Login />
          }
        />

        {/* Conditions générales */}
        <Route path="/cgu" element={<CGU />} />
        <Route
          path="/politique-confidentialite"
          element={<PolitiqueConfidentialite />}
        />
        <Route path="/prestataires" element={<Prestataires />} />
        <Route path="/prestataires/mj" element={<MJ />} />
        <Route path="/prestataires/ss" element={<SS />} />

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
