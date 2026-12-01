import { useEffect, useState } from "react";
import Modal from "../ui/Modal.jsx";
import Button from "../ui/Button.jsx";
import Input from "../ui/Input.jsx";
import { TabButton } from "../ui/Button.jsx";
import { CalendarCheck, ReceiptText } from "lucide-react";

export default function DeclarationGroupeeModal({
  open,
  reportingCount,
  facturingCount,
  saving,
  onClose,
  onSubmit,
}) {
  const [activeTab, setActiveTab] = useState("reporting");
  const [dateDeclaration, setDateDeclaration] = useState("");

  useEffect(() => {
    if (open) {
      setActiveTab("reporting");
      setDateDeclaration("");
    }
  }, [open]);

  const count = activeTab === "reporting" ? reportingCount : facturingCount;

  function handleSubmit(event) {
    event.preventDefault();

    if (!dateDeclaration || count === 0) return;

    onSubmit({
      type: activeTab,
      dateDeclaration,
    });
  }

  return (
    <Modal open={open} title="Déclaration groupée" onClose={onClose}>
      <form onSubmit={handleSubmit} className="p-6 space-y-5">
        {/* Onglets */}
        <div className="flex border-b border-blue-200">
          <TabButton
            label="E-Reporting"
            tab="reporting"
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            className="flex-1"
          />

          <TabButton
            label="E-Facturing"
            tab="facturing"
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            className="flex-1"
          />
        </div>

        {/* Informations */}
        <div className="rounded-lg bg-blue-50 p-4 text-sm text-blue-800">
          <div className="flex items-center gap-2 font-semibold mb-2">
            <ReceiptText size={18} />
            {activeTab === "reporting"
              ? "Déclaration E-Reporting"
              : "Déclaration E-Facturing"}
          </div>
          {count} paiement{count > 1 ? "s" : ""} en attente de déclaration.
        </div>

        {/* Date */}
        <Input
          id="Date_Declaration_Groupee"
          label="Date de déclaration"
          icon={CalendarCheck}
          type="date"
          value={dateDeclaration}
          onChange={(event) => setDateDeclaration(event.target.value)}
          required
        />

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Annuler
          </Button>

          <Button
            type="submit"
            disabled={saving || !dateDeclaration || count === 0}
          >
            {saving
              ? "Enregistrement..."
              : `Déclarer ${count} paiement${count > 1 ? "s" : ""}`}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
