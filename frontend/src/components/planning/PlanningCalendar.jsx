import { useMemo, useState } from "react";

import PlanningModal from "./PlanningModal";

import {
  START_HOUR,
  END_HOUR,
  HOUR_HEIGHT,
  getWeekDays,
  getMonday,
  addWeeks,
  formatDate,
  formatTime,
  getWeekLabel,
  isSameDay,
  getAppointmentPosition,
} from "./planning.utils";

const HOURS = Array.from(
  { length: END_HOUR - START_HOUR },
  (_, index) => START_HOUR + index,
);

const STATUS_COLORS = {
  Confirmé: "border-green-500 bg-green-50 text-green-800",
  En_attente: "border-amber-500 bg-amber-50 text-amber-800",
  Annulé: "border-red-500 bg-red-50 text-red-800",
  Réalisé: "border-blue-500 bg-blue-50 text-blue-800",
};

export default function PlanningCalendar({
  appointments = [],
  onAppointmentClick,
  onSlotClick,
  editable = true,
}) {
  const [currentWeek, setCurrentWeek] = useState(getMonday(new Date()));

  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const weekDays = useMemo(() => getWeekDays(currentWeek), [currentWeek]);

  const today = new Date();

  const handlePreviousWeek = () => {
    setCurrentWeek((date) => addWeeks(date, -1));
  };

  const handleNextWeek = () => {
    setCurrentWeek((date) => addWeeks(date, 1));
  };

  const handleToday = () => {
    setCurrentWeek(getMonday(new Date()));
  };

  const handleAppointmentClick = (appointment) => {
    setSelectedAppointment(appointment);
    onAppointmentClick?.(appointment);
  };

  const handleSlotClick = (date, hour) => {
    if (!editable) return;

    const start = new Date(date);
    start.setHours(hour, 0, 0, 0);

    onSlotClick?.({
      start,
      end: new Date(start.getTime() + 60 * 60 * 1000),
    });
  };

  return (
    <div className="w-full space-y-4">
      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">Planning</h2>

          <p className="mt-1 text-sm capitalize text-gray-500">
            {getWeekLabel(currentWeek)}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleToday}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Aujourd'hui
          </button>

          <button
            onClick={handlePreviousWeek}
            className="rounded-lg border border-gray-300 px-3 py-2 hover:bg-gray-50"
            aria-label="Semaine précédente"
          >
            ←
          </button>

          <button
            onClick={handleNextWeek}
            className="rounded-lg border border-gray-300 px-3 py-2 hover:bg-gray-50"
            aria-label="Semaine suivante"
          >
            →
          </button>
        </div>
      </div>

      {/* CALENDAR */}
      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="min-w-[850px]">
          {/* DAYS HEADER */}
          <div className="sticky top-0 z-20 grid grid-cols-[65px_repeat(7,minmax(0,1fr))] border-b bg-gray-50">
            <div className="border-r p-2" />

            {weekDays.map((day) => {
              const isToday = isSameDay(day, today);

              return (
                <div
                  key={day.toISOString()}
                  className="border-r px-2 py-3 text-center last:border-r-0"
                >
                  <p className="text-xs font-medium uppercase text-gray-500">
                    {formatDate(day, { weekday: "short" })}
                  </p>

                  <div
                    className={`mx-auto mt-1 flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold ${
                      isToday ? "bg-green-600 text-white" : "text-gray-800"
                    }`}
                  >
                    {day.getDate()}
                  </div>
                </div>
              );
            })}
          </div>

          {/* HOURS GRID */}
          <div className="grid grid-cols-[65px_repeat(7,minmax(0,1fr))]">
            {/* TIME COLUMN */}
            <div className="border-r">
              {HOURS.map((hour) => (
                <div
                  key={hour}
                  style={{ height: HOUR_HEIGHT }}
                  className="relative border-b border-gray-100"
                >
                  <span className="top-0 absolute right-2 text-xs text-gray-400">
                    {String(hour).padStart(2, "0")}:00
                  </span>
                </div>
              ))}
            </div>

            {/* DAYS COLUMNS */}
            {weekDays.map((day) => {
              const dayAppointments = appointments.filter((appointment) => {
                const start = new Date(appointment.start);
                const end = new Date(appointment.end);

                return (
                  isSameDay(start, day) &&
                  end > start &&
                  start.getHours() + start.getMinutes() / 60 < END_HOUR &&
                  end.getHours() + end.getMinutes() / 60 > START_HOUR
                );
              });

              return (
                <div
                  key={day.toISOString()}
                  className="relative border-r last:border-r-0"
                >
                  {/* HOUR SLOTS */}
                  {HOURS.map((hour) => (
                    <div
                      key={hour}
                      onClick={() => handleSlotClick(day, hour)}
                      style={{ height: HOUR_HEIGHT }}
                      className={`border-b border-gray-100 ${
                        editable ? "cursor-pointer hover:bg-green-50/50" : ""
                      }`}
                    />
                  ))}

                  {/* HALF-HOUR LINES */}
                  <div className="pointer-events-none absolute inset-0">
                    {HOURS.map((hour) => (
                      <div
                        key={hour}
                        style={{
                          top:
                            (hour - START_HOUR) * HOUR_HEIGHT + HOUR_HEIGHT / 2,
                        }}
                        className="absolute w-full border-t border-dashed border-gray-100"
                      />
                    ))}
                  </div>

                  {/* APPOINTMENTS */}
                  {dayAppointments.map((appointment) => {
                    const position = getAppointmentPosition(appointment);

                    const statusClass =
                      STATUS_COLORS[appointment.status] ||
                      STATUS_COLORS.pending;

                    const start = new Date(appointment.start);
                    const end = new Date(appointment.end);

                    return (
                      <button
                        key={appointment.id}
                        type="button"
                        onClick={() => handleAppointmentClick(appointment)}
                        style={{
                          top: position.top,
                          height: position.height,
                        }}
                        className={`absolute left-1 right-1 z-10 overflow-hidden rounded-md border-l-4 p-1.5 text-left text-xs shadow-sm transition hover:z-20 hover:shadow-md cursor-pointer ${statusClass}`}
                      >
                        <p className="truncate font-semibold">
                          {formatTime(start)} - {formatTime(end)}
                        </p>

                        <p className="mt-0.5 truncate font-semibold">
                          {appointment.title}
                        </p>

                        <p className="truncate">
                          {appointment.animal?.nom || ""}
                        </p>

                        {position.height >= 65 && (
                          <p className="truncate opacity-75">
                            {appointment.proprietaire?.nom || ""}
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* LEGEND */}
      <div className="flex flex-wrap gap-4 text-xs text-gray-600">
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-green-200 border-l-2 border-green-500" />
          Confirmé
        </span>

        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-amber-200 border-l-2 border-amber-500" />
          En attente
        </span>

        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-blue-200 border-l-2 border-blue-500" />
          Terminé
        </span>

        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-red-200 border-l-2 border-red-500" />
          Annulé
        </span>
      </div>

      {/* MODAL */}
      {selectedAppointment && (
        <PlanningModal
          appointment={selectedAppointment}
          onClose={() => setSelectedAppointment(null)}
        />
      )}
    </div>
  );
}
