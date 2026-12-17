import { useState } from "react";
import { Info, RotateCcw } from "lucide-react";

import Modal from "./Modal.jsx";
import Button from "./Button.jsx";

import { resetDemoApplication, DEMO_DATABASE } from "../../demo/demoSeed.js";

export default function DemoInfoModal({ open, onClose }) {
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
    <Modal
      open={open}
      title="Mode démonstration"
      onClose={() => {
        if (!resetting) onClose?.();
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
  );
}
