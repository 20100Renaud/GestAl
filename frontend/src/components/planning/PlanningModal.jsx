import { formatTime, formatDate } from "./planning.utils";

export default function PlanningModal({ appointment, onClose }) {
  if (!appointment) return null;

  const start = new Date(appointment.start);
  const end = new Date(appointment.end);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b p-5">
          <div>
            <p className="text-sm text-gray-500">Détails du rendez-vous</p>
            <h2 className="text-xl font-semibold text-gray-800">
              {appointment.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
            aria-label="Fermer"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="space-y-5 p-5">
          <div>
            <p className="text-sm text-gray-500">Date</p>
            <p className="font-medium text-gray-800">
              {formatDate(start, {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Horaires</p>
            <p className="font-medium text-gray-800">
              {formatTime(start)} - {formatTime(end)}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Prestation</p>
            <p className="font-medium text-gray-800">
              {appointment.prestation || "-"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Animal</p>
            <p className="font-medium text-gray-800">
              {appointment.animal?.nom || "-"}
              {appointment.animal?.espece && ` (${appointment.animal.espece})`}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Propriétaire</p>
            <p className="font-medium text-gray-800">
              {appointment.proprietaire?.nom || "-"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Lieu</p>
            <p className="font-medium text-gray-800">
              {appointment.lieu || "-"}
            </p>
          </div>

          {appointment.commentaire && (
            <div>
              <p className="text-sm text-gray-500">Commentaire</p>
              <p className="text-gray-700">{appointment.commentaire}</p>
            </div>
          )}

          <div>
            <span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
              {appointment.status === "confirmed"
                ? "Confirmé"
                : appointment.status || "À définir"}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t bg-gray-50 p-4">
          <button
            onClick={onClose}
            className="rounded-lg bg-gray-800 px-5 py-2 text-sm font-medium text-white hover:bg-gray-700"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
