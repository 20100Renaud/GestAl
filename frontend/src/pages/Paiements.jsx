import { useEffect, useMemo, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import PageHeader from "../components/ui/PageHeader.jsx";
import { CardFilter } from "../components/ui/Card.jsx";
import { formatDateInput, formatDateShort } from "../utils/formatDate.js";
import useConfirm from "../hooks/useConfirm.jsx";
import PaiementsModal from "../components/modals/Paiements_Modal.jsx";
import Alert from "../components/alerts/Alert.jsx";
import ErrorModal from "../components/alerts/ErrorModal.jsx";
import DeclarationGroupeeModal from "../components/modals/DeclarationGroupee_Modal.jsx";
import Button from "../components/ui/Button.jsx";
import {
  ChevronDown,
  BanknoteArrowDown,
  FileClock,
  FileCheck,
  FileCheck2,
} from "lucide-react";

import Table, {
  Vide,
  TableHead,
  TableHeader,
  TableRow,
  TableCell,
} from "../components/ui/Table.jsx";

import {
  getPaiements,
  createPaiement,
  updatePaiement,
  deletePaiement,
  declarerPaiementsGroupe,
} from "../api/paiements.js";

import { getPrestations } from "../api/prestations.js";

const emptyForm = {
  ID_Prestation: "",
  Date_Paiement: "",
  Date_Encaissement: "",
  Date_Declaration: "",
  Montant_Paiement: "",
  Moyen_Paiement: "",
  E_Reporting_Paiement: false,
  E_Facture_Paiement: false,
  E_Other_Paiement: false,
};

export default function Paiements() {
  const navigate = useNavigate();
  const location = useLocation();
  const { confirm, ConfirmDialog } = useConfirm();

  const [paiements, setPaiements] = useState([]);
  const [prestations, setPrestations] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedPrestation, setSelectedPrestation] = useState(null);
  const [search, setSearch] = useState("");
  const [filterCurrentYear, setFilterCurrentYear] = useState(false);
  const [filterCurrentMonth, setFilterCurrentMonth] = useState(false);
  const [filterPaiement, setFilterPaiement] = useState(null);
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [showDeclarationModal, setShowDeclarationModal] = useState(false);
  const [savingDeclaration, setSavingDeclaration] = useState(false);

  async function loadData() {
    try {
      setLoading(true);
      setError("");

      const [paiementsData, prestationsData] = await Promise.all([
        getPaiements(),
        getPrestations(),
      ]);

      setPaiements(paiementsData);
      setPrestations(prestationsData);
    } catch (err) {
      setError(err.message);
      setShowErrorModal(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const statut = params.get("statut");

    if (statut === "a-encaisser") {
      setFilterPaiement("a-encaisser");
      setSearch("À encaisser");
      setFilterCurrentYear(false);
      setFilterCurrentMonth(false);
    } else if (statut === "encaissements") {
      setFilterPaiement(null);
      setFilterCurrentYear(true);
      setFilterCurrentMonth(false);
      setSearch(String(new Date().getFullYear()));
    } else if (statut === "encaissements-mois") {
      setFilterPaiement(null);
      setFilterCurrentYear(false);
      setFilterCurrentMonth(true);
      setSearch(
        new Date().toLocaleDateString("fr-FR", {
          month: "long",
          year: "numeric",
        }),
      );
    } else if (statut === "a-declarer") {
      setFilterPaiement("a-declarer");
      setSearch("À déclarer");
      setFilterCurrentYear(false);
      setFilterCurrentMonth(false);
    }

    if (statut) {
      navigate(location.pathname, {
        replace: true,
        state: location.state,
      });
    }
  }, [location.search, location.pathname, location.state, navigate]);

  function getToday() {
    const now = new Date();

    return new Date(now.getTime() - now.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
  }

  function openCreateForm() {
    setEditingId(null);
    setSelectedPrestation(null);

    setForm({
      ...emptyForm,
      Date_Paiement: getToday(),
    });

    setError("");
    setShowForm(true);
  }

  function handleSearchChange(value) {
    setSearch(value);

    if (!value.trim()) {
      setFilterCurrentYear(false);
      setFilterCurrentMonth(false);
      setFilterPaiement(null);
    }
  }

  function isPaiementComplete(form) {
    const hasMontant = Number(form.Montant_Paiement) > 0;
    const hasMoyen = Boolean(form.Moyen_Paiement?.trim());

    const hasType =
      form.E_Reporting_Paiement ||
      form.E_Facture_Paiement ||
      form.E_Other_Paiement;

    return hasMontant && hasMoyen && hasType;
  }

  function openEditForm(paiement) {
    setEditingId(paiement.ID_Paiement);

    setSelectedPrestation(
      paiement.Prestation_Paiement ??
        prestations.find(
          (item) =>
            String(item.ID_Prestation) === String(paiement.ID_Prestation),
        ) ??
        null,
    );

    setForm({
      ID_Prestation: paiement.ID_Prestation ?? "",

      Date_Paiement: formatDateInput(paiement.Date_Paiement) ?? "",

      Date_Encaissement: formatDateInput(paiement.Date_Encaissement) ?? "",

      Date_Declaration: formatDateInput(paiement.Date_Declaration) ?? "",

      Montant_Paiement: paiement.Montant_Paiement ?? "",
      Moyen_Paiement: paiement.Moyen_Paiement ?? "",

      E_Reporting_Paiement: Boolean(paiement.E_Reporting_Paiement),
      E_Facture_Paiement: Boolean(paiement.E_Facture_Paiement),
      E_Other_Paiement: Boolean(paiement.E_Other_Paiement),
    });

    setError("");
    setShowForm(true);
  }

  function closeForm() {
    if (saving) {
      return;
    }

    setShowForm(false);
    setEditingId(null);
    setSelectedPrestation(null);
    setForm(emptyForm);
  }

  function openPrestation(prestation) {
    if (!prestation?.ID_Prestation) {
      return;
    }

    navigate("/prestations", {
      state: {
        openPrestationId: prestation.ID_Prestation,
      },
    });

    setShowForm(false);
  }

  function getProprietaireLabel(prestation) {
    const proprietaire = prestation.Proprietaire_Prestation;

    if (!proprietaire) {
      return "-";
    }

    if (proprietaire.Etablissement) {
      return (
        <span className="flex flex-col md:flex-row md:gap-1 justify-center">
          <span>{proprietaire.Raison_sociale}</span>

          <span>{proprietaire.Etablissement}</span>
        </span>
      );
    }

    return (
      <span className="flex flex-col md:flex-row md:gap-1 justify-center">
        <span>{proprietaire.Prenom_Proprietaire}</span>

        <span>{proprietaire.Nom_Proprietaire}</span>
      </span>
    );
  }

  function togglePaymentFilter(filter) {
    const labels = {
      "a-encaisser": "À encaisser",
      "a-declarer": "À déclarer",
      "e-reporting": "E-Reporting",
      "e-facture": "E-Facture",
      autre: "Autre",
      cheque: "Chèque",
      especes: "Espèces",
      virement: "Virement",
    };

    setFilterPaiement((current) => {
      const next = current === filter ? null : filter;
      setSearch(next ? labels[next] : "");
      setFilterCurrentYear(false);
      setFilterCurrentMonth(false);
      return next;
    });
  }

  function normalizeText(value) {
    return String(value ?? "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();
  }

  function isInCurrentMonth(dateValue) {
    if (!dateValue) return false;

    const date = new Date(dateValue);
    const now = new Date();

    return (
      !Number.isNaN(date.getTime()) &&
      date.getFullYear() === now.getFullYear() &&
      date.getMonth() === now.getMonth()
    );
  }

  const filteredPaiements = useMemo(() => {
    const value = search.trim().toLowerCase();
    const currentYear = new Date().getFullYear();

    return paiements.filter((paiement) => {
      const prestation = paiement.Prestation_Paiement;
      const proprietaire = prestation?.Proprietaire_Prestation;

      if (filterPaiement === "a-encaisser" && paiement.Date_Encaissement) {
        return false;
      }

      if (filterPaiement === "a-declarer") {
        if (!paiement.Date_Encaissement || paiement.Date_Declaration) {
          return false;
        }
      }

      if (
        filterPaiement === "e-reporting" &&
        (!paiement.E_Reporting_Paiement ||
          !paiement.Date_Encaissement ||
          paiement.Date_Declaration)
      ) {
        return false;
      }

      if (
        filterPaiement === "e-facture" &&
        (!paiement.E_Facture_Paiement ||
          !paiement.Date_Encaissement ||
          paiement.Date_Declaration)
      ) {
        return false;
      }

      if (filterPaiement === "autre" && !paiement.E_Other_Paiement) {
        return false;
      }

      if (
        ["cheque", "especes", "virement"].includes(filterPaiement) &&
        normalizeText(paiement.Moyen_Paiement) !== filterPaiement
      ) {
        return false;
      }

      if (filterCurrentYear) {
        if (!paiement.Date_Encaissement) {
          return false;
        }

        const date = new Date(paiement.Date_Encaissement);

        if (
          Number.isNaN(date.getTime()) ||
          date.getFullYear() !== currentYear
        ) {
          return false;
        }
      }

      if (filterCurrentMonth && !isInCurrentMonth(paiement.Date_Encaissement)) {
        return false;
      }

      const typePaiement = paiement.E_Reporting_Paiement
        ? "e-reporting"
        : paiement.E_Facture_Paiement
          ? "e-facture"
          : paiement.E_Other_Paiement
            ? "autre"
            : "";

      const fields = [
        paiement.Date_Encaissement
          ? new Date(paiement.Date_Encaissement).toLocaleDateString("fr-FR")
          : "À encaisser",

        paiement.Date_Encaissement && !paiement.Date_Declaration
          ? "À déclarer"
          : "",

        paiement.Date_Encaissement
          ? new Date(paiement.Date_Encaissement).getFullYear()
          : "",

        paiement.Date_Encaissement
          ? new Date(paiement.Date_Encaissement).toLocaleDateString("fr-FR", {
              month: "long",
              year: "numeric",
            })
          : "",

        paiement.Montant_Paiement,
        paiement.Moyen_Paiement,
        typePaiement,
        proprietaire?.Nom_Proprietaire,
        proprietaire?.Prenom_Proprietaire,
        proprietaire?.Etablissement,
        proprietaire?.Raison_sociale,
      ];

      return fields
        .filter((field) => field !== null && field !== undefined)
        .some((field) => String(field).toLowerCase().includes(value));
    });
  }, [
    paiements,
    search,
    filterCurrentYear,
    filterCurrentMonth,
    filterPaiement,
  ]);

  const paiementsReporting = paiements.filter(
    (p) => p.E_Reporting_Paiement && p.Date_Encaissement && !p.Date_Declaration,
  );

  const paiementsFacturing = paiements.filter(
    (p) => p.E_Facture_Paiement && p.Date_Encaissement && !p.Date_Declaration,
  );

  const totalMontant = useMemo(() => {
    return filteredPaiements.reduce(
      (total, paiement) => total + (Number(paiement.Montant_Paiement) || 0),
      0,
    );
  }, [filteredPaiements]);

  async function handleDeclarationGroupee({ type, dateDeclaration }) {
    const liste =
      type === "reporting" ? paiementsReporting : paiementsFacturing;

    if (!liste.length || !dateDeclaration) return;

    try {
      setSavingDeclaration(true);
      setError("");

      await declarerPaiementsGroupe({
        ids: liste.map((paiement) => paiement.ID_Paiement),
        type,
        dateDeclaration,
      });

      await loadData();

      setShowDeclarationModal(false);
    } catch (err) {
      setError(err.message);
      setShowErrorModal(true);
    } finally {
      setSavingDeclaration(false);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const paiementComplete = isPaiementComplete(form);

    if (form.Date_Encaissement && !paiementComplete) {
      setError(
        "Un montant, un moyen de paiement et un type de paiement sont nécessaires pour renseigner la date d'encaissement.",
      );
      return;
    }

    if (form.Date_Declaration && !form.Date_Encaissement) {
      setError("Un paiement doit être encaissé avant de pouvoir être déclaré.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      if (editingId) {
        await updatePaiement(editingId, form);
      } else {
        await createPaiement(form);
      }

      await loadData();
      closeForm();
    } catch (err) {
      setError(err.message);
      setShowErrorModal(true);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    const paiement = paiements.find(
      (item) => String(item.ID_Paiement) === String(id),
    );

    if (!paiement) {
      setError("Paiement introuvable.");
      return;
    }

    await confirm({
      title: "Supprimer ce paiement",

      message: `Le paiement de ${paiement.Montant_Paiement} €${
        paiement.Moyen_Paiement ? ` (${paiement.Moyen_Paiement})` : ""
      }

    ${
      paiement.Date_Paiement
        ? `- Reçu le ${formatDateShort(paiement.Date_Paiement)}`
        : "- Non-perçu"
    }
    ${
      paiement.Date_Encaissement
        ? `- Encaissé le ${formatDateShort(paiement.Date_Encaissement)}`
        : "- Non-encaissé "
    }

    Va être définitivement supprimé.`,

      onConfirm: async () => {
        try {
          setSaving(true);
          setError("");

          await deletePaiement(id);

          if (String(editingId) === String(id)) {
            closeForm();
          }

          await loadData();
        } catch (err) {
          setError(err.message);
          setShowErrorModal(true);
          throw err;
        } finally {
          setSaving(false);
        }
      },
    });
  }

  return (
    <div className="w-full">
      {error && <Alert variant="error">{error}</Alert>}

      <PageHeader
        title={
          <>
            <span className="hidden md:inline">Gestion des Paiements</span>

            <span className="md:hidden">Paiements</span>
          </>
        }
        search={search}
        onSearchChange={handleSearchChange}
        searchPlaceholder="Rechercher un paiement..."
        className="mb-6"
      />

      <div className="grid gap-1 xl:grid-cols-3">
        {/* Année, mois et à encaisser - toujours visibles */}
        <div className="flex flex-wrap justify-center gap-1">
          <CardFilter
            title={`${new Date().getFullYear()}`}
            value={
              paiements.filter((p) => {
                if (!p.Date_Encaissement) return false;
                const date = new Date(p.Date_Encaissement);
                return (
                  !Number.isNaN(date.getTime()) &&
                  date.getFullYear() === new Date().getFullYear()
                );
              }).length
            }
            color="green"
            active={filterCurrentYear}
            onClick={() => {
              const next = !filterCurrentYear;
              setFilterCurrentYear(next);
              setFilterCurrentMonth(false);
              setFilterPaiement(null);
              setSearch(next ? String(new Date().getFullYear()) : "");
            }}
            className="min-w-24"
          />

          <CardFilter
            title={new Date()
              .toLocaleDateString("fr-FR", { month: "long" })
              .replace(/^./, (char) => char.toUpperCase())}
            value={
              paiements.filter((p) => isInCurrentMonth(p.Date_Encaissement))
                .length
            }
            color="green"
            active={filterCurrentMonth}
            onClick={() => {
              const next = !filterCurrentMonth;
              setFilterCurrentMonth(next);
              setFilterCurrentYear(false);
              setFilterPaiement(null);
              setSearch(
                next
                  ? new Date().toLocaleDateString("fr-FR", {
                      month: "long",
                      year: "numeric",
                    })
                  : "",
              );
            }}
            className="min-w-24"
          />

          <CardFilter
            title="À encaisser"
            value={paiements.filter((p) => !p.Date_Encaissement).length}
            color="purple"
            active={filterPaiement === "a-encaisser"}
            onClick={() => {
              setFilterCurrentYear(false);
              setFilterCurrentMonth(false);
              togglePaymentFilter("a-encaisser");
            }}
            className="min-w-24"
          />
        </div>

        {/* Moyen de paiements */}
        <div
          className={`
            flex flex-wrap justify-center gap-1 transition-all duration-300 ease-in-out
            ${
              showMoreFilters
                ? "max-h-40 opacity-100 translate-y-0"
                : "max-h-0 opacity-0 -translate-y-2 pointer-events-none xl:max-h-40 xl:opacity-100 xl:translate-y-0 xl:pointer-events-auto"
            }
          `}
        >
          <CardFilter
            title="Chèque"
            value={
              paiements.filter(
                (p) => normalizeText(p.Moyen_Paiement) === "cheque",
              ).length
            }
            color="blue"
            active={filterPaiement === "cheque"}
            onClick={() => {
              setFilterCurrentMonth(false);
              togglePaymentFilter("cheque");
            }}
            className="min-w-24"
          />

          <CardFilter
            title="Espèces"
            value={
              paiements.filter(
                (p) => normalizeText(p.Moyen_Paiement) === "especes",
              ).length
            }
            color="blue"
            active={filterPaiement === "especes"}
            onClick={() => {
              setFilterCurrentMonth(false);
              togglePaymentFilter("especes");
            }}
            className="min-w-24"
          />

          <CardFilter
            title="Virement"
            value={
              paiements.filter(
                (p) => normalizeText(p.Moyen_Paiement) === "virement",
              ).length
            }
            color="blue"
            active={filterPaiement === "virement"}
            onClick={() => {
              setFilterCurrentMonth(false);
              togglePaymentFilter("virement");
            }}
            className="min-w-24"
          />
        </div>

        {/* Types */}
        <div
          className={`
            flex flex-wrap justify-center gap-1
            transition-all duration-300 ease-in-out
            ${
              showMoreFilters
                ? "max-h-40 opacity-100 translate-y-0"
                : "max-h-0 opacity-0 -translate-y-2 pointer-events-none xl:max-h-40 xl:opacity-100 xl:translate-y-0 xl:pointer-events-auto"
            }
          `}
        >
          <CardFilter
            title="E-Reporting"
            value={
              paiements.filter(
                (p) =>
                  p.E_Reporting_Paiement &&
                  p.Date_Encaissement &&
                  !p.Date_Declaration,
              ).length
            }
            color="blue"
            active={filterPaiement === "e-reporting"}
            onClick={() => {
              setFilterCurrentMonth(false);
              togglePaymentFilter("e-reporting");
            }}
            className="min-w-24"
          />

          <CardFilter
            title="E-Facturing"
            value={
              paiements.filter(
                (p) =>
                  p.E_Facture_Paiement &&
                  p.Date_Encaissement &&
                  !p.Date_Declaration,
              ).length
            }
            color="blue"
            active={filterPaiement === "e-facture"}
            onClick={() => {
              setFilterCurrentMonth(false);
              togglePaymentFilter("e-facture");
            }}
            className="min-w-24"
          />

          <CardFilter
            title="Autre"
            value={paiements.filter((p) => p.E_Other_Paiement).length}
            color="orange"
            active={filterPaiement === "autre"}
            onClick={() => {
              setFilterCurrentMonth(false);
              togglePaymentFilter("autre");
            }}
            className="min-w-24"
          />
        </div>
      </div>

      {/* More filters */}
      <div className="mb-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setShowMoreFilters((prev) => !prev)}
          className="xl:hidden flex items-center justify-center gap-1 mx-auto cursor-pointer text-blue-900 hover:font-medium"
          aria-expanded={showMoreFilters}
          aria-label={
            showMoreFilters
              ? "Masquer les filtres supplémentaires"
              : "Afficher les filtres supplémentaires"
          }
        >
          <span className="text-sm">
            {showMoreFilters ? "Moins de filtres" : "Plus de filtres"}
          </span>
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${
              showMoreFilters ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Btn déclaration */}
      <div className="flex justify-end mb-3">
        <Button
          variant="clear_blue"
          onClick={() => setShowDeclarationModal(true)}
          disabled={
            paiementsReporting.length === 0 && paiementsFacturing.length === 0
          }
        >
          <FileCheck2 size={18} className="mr-2" />
          Déclaration groupée
        </Button>
      </div>

      {/* Count */}
      {!loading && (
        <div className="flex justify-center">
          <div className="flex gap-8">
            <span className="rounded-t-lg bg-blue-200 px-3 text-xs font-medium text-blue-700">
              {filteredPaiements.length} paiement
              {filteredPaiements.length > 1 ? "s" : ""}
            </span>

            <span className="rounded-t-lg bg-blue-200 px-3 text-xs font-medium text-blue-700">
              Total :{" "}
              {totalMontant.toLocaleString("fr-FR", {
                style: "currency",
                currency: "EUR",
              })}
            </span>
          </div>
        </div>
      )}

      {loading ? (
        <p>Chargement...</p>
      ) : filteredPaiements.length === 0 ? (
        <Vide search={search} />
      ) : (
        <Table>
          <TableHead>
            <TableRow>
              <TableHeader>état</TableHeader>
              <TableHeader>Propriétaire</TableHeader>
              <TableHeader>Montant</TableHeader>
              <TableHeader className="hidden lg:table-cell">Moyen</TableHeader>
              <TableHeader className="hidden lg:table-cell">Type</TableHeader>
            </TableRow>
          </TableHead>

          <tbody>
            {filteredPaiements.map((paiement) => (
              <TableRow
                key={paiement.ID_Paiement}
                onClick={() => openEditForm(paiement)}
              >
                <TableCell>
                  <div className="flex items-center justify-center">
                    {paiement.Date_Declaration ? (
                      <FileCheck
                        size={20}
                        className="text-green-600"
                        title="Déclaré"
                      />
                    ) : paiement.Date_Encaissement ? (
                      <FileClock
                        size={20}
                        className="text-orange-500"
                        title="À déclarer"
                      />
                    ) : (
                      <BanknoteArrowDown
                        size={20}
                        className="text-orange-500"
                        title="À encaisser"
                      />
                    )}
                  </div>
                </TableCell>

                <TableCell>
                  {paiement.Prestation_Paiement
                    ? getProprietaireLabel(paiement.Prestation_Paiement)
                    : "-"}
                </TableCell>

                <TableCell>{paiement.Montant_Paiement ?? "-"} €</TableCell>

                <TableCell className="hidden lg:table-cell">
                  {paiement.Moyen_Paiement || "-"}
                </TableCell>

                <TableCell className="hidden lg:table-cell">
                  {paiement.E_Reporting_Paiement
                    ? "E-Reporting"
                    : paiement.E_Facture_Paiement
                      ? "E-Facture"
                      : paiement.E_Other_Paiement
                        ? "Autre"
                        : "-"}
                </TableCell>
              </TableRow>
            ))}
          </tbody>
        </Table>
      )}

      <PaiementsModal
        open={showForm}
        editingId={editingId}
        form={form}
        setForm={setForm}
        prestations={prestations}
        prestation={selectedPrestation}
        saving={saving}
        onClose={closeForm}
        onSubmit={handleSubmit}
        onDelete={handleDelete}
        onOpenPrestation={() => openPrestation(selectedPrestation)}
      />

      <DeclarationGroupeeModal
        open={showDeclarationModal}
        reportingCount={paiementsReporting.length}
        facturingCount={paiementsFacturing.length}
        saving={savingDeclaration}
        onClose={() => setShowDeclarationModal(false)}
        onSubmit={handleDeclarationGroupee}
      />

      {ConfirmDialog}

      <ErrorModal
        open={showErrorModal}
        message={error}
        onClose={() => {
          setShowErrorModal(false);
          setError("");
        }}
      />
    </div>
  );
}
