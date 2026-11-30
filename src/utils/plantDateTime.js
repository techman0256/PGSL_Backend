const PLANT_TIME_ZONE = "Asia/Kolkata";
const PLANT_UTC_OFFSET = "+05:30";

const isValidDate = (date) => date instanceof Date && !Number.isNaN(date.getTime());

const parsePlantDateTime = (value) => {
  if (value instanceof Date) return isValidDate(value) ? value : null;
  if (typeof value !== "string" || !value.trim()) return null;

  const text = value.trim();
  const hasOffset = /(Z|[+-]\d{2}:\d{2})$/i.test(text);
  const isDateOnly = /^\d{4}-\d{2}-\d{2}$/.test(text);
  const isLocalDateTime =
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?$/.test(text);

  if (hasOffset) {
    const parsed = new Date(text);
    return isValidDate(parsed) ? parsed : null;
  }

  if (!isDateOnly && !isLocalDateTime) return null;

  const plantLocalValue = isDateOnly ? `${text}T00:00:00` : text;
  const parsed = new Date(`${plantLocalValue}${PLANT_UTC_OFFSET}`);
  if (!isValidDate(parsed)) return null;

  const plantParts = new Intl.DateTimeFormat("en-CA", {
    timeZone: PLANT_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(parsed);
  const parts = Object.fromEntries(plantParts.map(({ type, value: part }) => [type, part]));
  const expected = plantLocalValue.length === 10
    ? `${plantLocalValue}T00:00:00`
    : plantLocalValue.length === 16
      ? `${plantLocalValue}:00`
      : plantLocalValue;
  const actual = `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}`;

  return actual === expected ? parsed : null;
};

const getPlantDateKey = (date) => {
  if (!isValidDate(date)) return "";

  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: PLANT_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
};

const getPlantTime = (date) => {
  if (!isValidDate(date)) return "";

  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: PLANT_TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.hour}:${values.minute}`;
};

module.exports = { parsePlantDateTime, getPlantDateKey, getPlantTime };
