const ARGENTINA_TIME_ZONE = "America/Argentina/Buenos_Aires";

function toDate(value) {
  if (value instanceof Date) return value;
  return new Date(value);
}

function getDayKeyInArgentina(value) {
  const date = toDate(value);
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: ARGENTINA_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(date);
}

export function formatTime(value) {
  const date = toDate(value);
  return new Intl.DateTimeFormat("es-AR", {
    timeZone: ARGENTINA_TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(date);
}

export function formatDateShort(value) {
  const date = toDate(value);
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: ARGENTINA_TIME_ZONE,
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(date);
}

export function getHoyOAyer(value) {
  const inputKey = getDayKeyInArgentina(value);
  const today = new Date();
  const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);

  const todayKey = getDayKeyInArgentina(today);
  const yesterdayKey = getDayKeyInArgentina(yesterday);

  if (inputKey === todayKey) return "Hoy";
  if (inputKey === yesterdayKey) return "Ayer";
  return formatDateShort(value);
}

export { ARGENTINA_TIME_ZONE };
