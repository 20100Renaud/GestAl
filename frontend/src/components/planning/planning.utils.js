export const START_HOUR = 8;
export const END_HOUR = 20;
export const HOUR_HEIGHT = 64;

export const getMonday = (date) => {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);

  const day = result.getDay();
  result.setDate(result.getDate() - (day === 0 ? 6 : day - 1));

  return result;
};

export const addDays = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

export const addWeeks = (date, weeks) => {
  return addDays(date, weeks * 7);
};

export const getWeekDays = (date) => {
  const monday = getMonday(date);

  return Array.from({ length: 7 }, (_, index) => addDays(monday, index));
};

export const formatDate = (date, options = {}) => {
  return new Intl.DateTimeFormat("fr-FR", options).format(date);
};

export const formatTime = (date) => {
  return formatDate(date, {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const isSameDay = (date1, date2) => {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
};

export const getAppointmentPosition = (appointment) => {
  const start = new Date(appointment.start);
  const end = new Date(appointment.end);

  const startMinutes = Math.max(
    0,
    start.getHours() * 60 + start.getMinutes() - START_HOUR * 60,
  );

  const endMinutes = Math.min(
    (END_HOUR - START_HOUR) * 60,
    end.getHours() * 60 + end.getMinutes() - START_HOUR * 60,
  );

  return {
    top: (startMinutes / 60) * HOUR_HEIGHT,
    height: Math.max(24, ((endMinutes - startMinutes) / 60) * HOUR_HEIGHT),
  };
};

export const getWeekLabel = (date) => {
  const days = getWeekDays(date);
  const first = days[0];
  const last = days[6];

  if (first.getMonth() === last.getMonth()) {
    return `${formatDate(first, { day: "numeric" })} - ${formatDate(last, {
      day: "numeric",
      month: "long",
      year: "numeric",
    })}`;
  }

  return `${formatDate(first, {
    day: "numeric",
    month: "short",
  })} - ${formatDate(last, {
    day: "numeric",
    month: "short",
    year: "numeric",
  })}`;
};
