import { useState } from "react";
import { Menu, RotateCcw, Info } from "lucide-react";

import { usePageTitle } from "../../context/PageTitleContext.jsx";
import { IS_DEMO } from "../../config.js";

import Modal from "../ui/Modal.jsx";
import Button from "../ui/Button.jsx";

import { resetDemoApplication } from "../../demo/demoSeed.js";
import { DEMO_DATABASE } from "../../demo/demoSeed.js";

export default function Topbar({ onMenuClick }) {
  const { title } = usePageTitle();

  const [showDemoModal, setShowDemoModal] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [error, setError] = useState("");

  function handleResetDemo() {
    if (resetting) return;

    try {
      setResetting(true);
      setError("");

      resetDemoApplication(DEMO_DATABASE);

      window.location.reload();
    } catch (error) {
      console.error("Erreur réinitialisation DEMO :", error);

      setError(
        error.message || "Impossible de réinitialiser la démonstration.",
      );

      setResetting(false);
    }
  }

  return (
    <>
      <header className="relative flex min-h-[72px] items-center border-b border-blue-200 bg-blue-950 md:bg-white px-4 md:px-8 text-blue-300 md:text-blue-900">
        <div className="flex flex-1 min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            className="cursor-pointer rounded-lg p-2 hover:bg-blue-100 md:hidden"
            aria-label="Ouvrir le menu"
          >
            <Menu size={22} />
          </button>

          <h2 className="truncate text-xl font-semibold md:text-2xl">
            {title || "Administration"}
          </h2>
        </div>

        {IS_DEMO && (
          <button
            type="button"
            onClick={() => setShowDemoModal(true)}
            className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold tracking-wider text-blue-700 border border-blue-300 hover:bg-blue-200 transition-colors cursor-pointer"
            title="Informations sur le mode démonstration"
          >
            MODE DÉMO
          </button>
        )}
      </header>

      {/* MODAL MODE DEMO */}
      <Modal
        open={showDemoModal}
        title="Mode démonstration"
        onClose={() => {
          if (!resetting) setShowDemoModal(false);
        }}
      >
        <div className="space-y-5 p-4">
          <div className="flex items-start gap-3 rounded-lg bg-blue-100 p-4 text-blue-900">
            <Info size={24} className="shrink-0 mt-1" />

            <div>
              <h3 className="font-semibold mb-2">
                Bienvenue dans la démonstration de GestAL !
              </h3>

              <p className="text-sm leading-relaxed">
                Vous utilisez actuellement une version de démonstration. Les
                données affichées sont fictives et sont enregistrées localement
                dans votre navigateur.
              </p>
            </div>
          </div>

          <div className="text-sm text-blue-900 pl-4">
            <li>
              <ul className="">
                Vous utilisez actuellement une version de démonstartion. Les
                données sont fictives et les modifications sont enregistrées
                uniquement dans votre navigateur.
              </ul>
            </li>
          </div>

          <div className="border-t border-blue-200 pt-4 space-y-3">
            <div>
              <h3 className="font-semibold text-blue-950">
                Réinitialiser la démonstration
              </h3>

              <p className="mt-1 text-sm text-blue-700">
                Toutes les modifications effectuées seront perdues. Les données
                initiales seront restaurées et vous serez déconnecté de la
                démonstration.
              </p>
            </div>

            {error && (
              <p className="rounded-lg bg-red-100 p-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <Button
              variant="danger"
              onClick={handleResetDemo}
              disabled={resetting}
              className="w-full gap-2"
            >
              <RotateCcw size={17} />

              {resetting
                ? "Réinitialisation..."
                : "Réinitialiser la démonstration"}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
