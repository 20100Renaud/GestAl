import Modal from "./Modal.jsx";
import { ShieldCheck, BriefcaseBusiness, UserRound } from "lucide-react";

const DEMO_USERS = [
  {
    name: "Administrateur",
    role: "Administration",
    email: "admin@gestal-demo.fr",
    password: "demo",
    icon: ShieldCheck,
    color: "bg-purple-100 text-purple-700",
  },
  {
    name: "Thomas MARTIN",
    role: "Professionnel",
    email: "thomas.martin@gestal-demo.fr",
    password: "demo",
    icon: BriefcaseBusiness,
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Sophie DURAND",
    role: "Client",
    email: "sophie.durand@gestal-demo.fr",
    password: "demo",
    icon: UserRound,
    color: "bg-green-100 text-green-700",
  },
];

export default function DemoUsersModal({ open, onClose, onSelect }) {
  return (
    <Modal open={open} title="Comptes de démonstration" onClose={onClose}>
      <div className="space-y-3 p-3">
        <p className="mb-4 text-sm text-blue-600">
          Sélectionnez un profil pour accéder à l'espace correspondant.
        </p>

        {DEMO_USERS.map((user) => {
          const Icon = user.icon;

          return (
            <button
              key={user.email}
              type="button"
              onClick={() => onSelect(user)}
              className="
                flex w-full items-center gap-3
                rounded-lg border border-blue-200
                bg-white p-3 text-left
                transition hover:border-blue-400
                hover:bg-blue-50 cursor-pointer
              "
            >
              <div
                className={`
                  flex h-10 w-10 shrink-0 items-center
                  justify-center rounded-xl
                  ${user.color}
                `}
              >
                <Icon size={21} strokeWidth={2} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-semibold text-blue-950">{user.name}</p>
                <p className="text-xs text-blue-500">{user.role}</p>
              </div>

              <span className="text-sm font-medium text-blue-600">
                Choisir →
              </span>
            </button>
          );
        })}
      </div>
    </Modal>
  );
}
