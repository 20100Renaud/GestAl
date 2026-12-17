import { useState } from "react";
import { useLocation } from "react-router-dom";

import { useAuth } from "../context/AuthContext.jsx";
import { IS_DEMO } from "../config.js";
import { DEMO_DATABASE } from "../demo/demoSeed.js";

import PublicHeader from "../components/headers/PublicHeader.jsx";
import Footer from "../components/headers/Footer.jsx";
import ErrorModal from "../components/alerts/ErrorModal.jsx";
import DemoUsersModal from "../components/ui/DemoUsersModal.jsx";
import DemoInfoModal from "../components/ui/DemoInfoModal.jsx";
import Button from "../components/ui/Button.jsx";
import Input from "../components/ui/Input.jsx";
import { Users, Info } from "lucide-react";

export default function Login() {
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const location = useLocation();
  const sessionExpired = location.state?.sessionExpired;

  const demoUsers = IS_DEMO ? DEMO_DATABASE.T_Users : [];
const [showDemoUsers, setShowDemoUsers] = useState(false);

  function selectDemoAccount(user) {
    setEmail(user.Email_User);
    setPassword(user.Password_Hash_User);

    setError("");
    setShowErrorModal(false);
    setShowDemoModal(false);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setSubmitting(true);

    try {
      await login(email, password);
    } catch (error) {
      setError(error.message);
      setShowErrorModal(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen flex flex-col colored-bloc">
      <PublicHeader variant="tohome" />

      <div className="flex flex-1 items-center justify-center">
        <div className="w-full max-w-xs">
          {/* LOGIN CARD */}
          <div className="bg-white border border-blue-200 rounded-xl shadow-sm p-8">
            <div className="mb-6 text-center">
              <h2 className="text-xl font-semibold text-blue-900">Connexion</h2>

              <p className="mt-1 text-sm text-blue-500">
                Espace client et professionnel.
              </p>
            </div>

            {sessionExpired && (
              <div className="mb-5 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                Votre session a expiré pour des raisons de sécurité. Veuillez
                vous reconnecter pour continuer.
              </div>
            )}

            {/* MODE DEMO */}
            {IS_DEMO && (
              <div className="flex flex-col justify-around my-5 border border-blue-100 px-2 py-4 bg-blue-50 rounded gap-2">
                <button
                  type="button"
                  className="flex items-center justify-center gap-1 mb-2 text-center text-xs text-blue-400 font-semibold px-4 py-2 rounded-md  text-blue-700 transition hover:bg-white border border border-blue-50 hover:border-blue-300  cursor-pointer"
                  onClick={() => setShowDemoModal(true)}
                >
                  <Info size={18} />
                  MODE DÉMO
                </button>

                <Button
                  type="button"
                  variant="clear_blue"
                  className="w-full gap-2"
                  onClick={() => setShowDemoUsers(true)}
                >
                  <Users size={18} />
                  Profils disponibles
                </Button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                id="email"
                label="E-mail"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />

              <Input
                id="password"
                label="Mot de passe"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />

              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {error}
                </div>
              )}

              <Button type="submit" disabled={submitting} className="w-full">
                {submitting ? "Connexion..." : "Se connecter"}
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* DEMO INFO MODAL */}
      <DemoInfoModal
        open={showDemoModal}
        onClose={() => setShowDemoModal(false)}
      />

      {/* DEMO ACCOUNTS MODAL */}
      <DemoUsersModal
        open={showDemoUsers}
        onClose={() => setShowDemoUsers(false)}
        onSelect={(user) => {
          setEmail(user.email);
          setPassword(user.password);
          setError("");
          setShowDemoUsers(false);
        }}
      />

      {/* ERROR MODAL */}
      <ErrorModal
        open={showErrorModal}
        message={error}
        onClose={() => {
          setShowErrorModal(false);
          setError("");
        }}
      />

      <Footer />
    </main>
  );
}
