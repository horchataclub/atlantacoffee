const DAYS = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

// Convert a "7:00 AM" style string to minutes since midnight.
function parseTime(value) {
  if (!value) return null;
  const match = value.trim().match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!match) return null;
  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const meridiem = match[3].toUpperCase();
  if (meridiem === "PM" && hours !== 12) hours += 12;
  if (meridiem === "AM" && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

export function isOpenNow(openingHours) {
  const now = new Date();
  const today = openingHours && openingHours[DAYS[now.getDay()]];
  if (!today) return false;
  const [open, close] = today.split("-").map((part) => parseTime(part));
  if (open == null || close == null) return false;
  const current = now.getHours() * 60 + now.getMinutes();
  return current >= open && current < close;
}

const WEEK = [
  ["monday", "Mon"],
  ["tuesday", "Tue"],
  ["wednesday", "Wed"],
  ["thursday", "Thu"],
  ["friday", "Fri"],
  ["saturday", "Sat"],
  ["sunday", "Sun"],
];

// Open days as Monday-first ranges, e.g. "Mon–Sun" or "Mon–Tue, Thu–Sat".
export function openDays(openingHours) {
  const isOpen = ([day]) => {
    const hours = openingHours && openingHours[day];
    return Boolean(hours) && !/closed/i.test(hours);
  };

  const ranges = [];
  let start = null;
  WEEK.forEach((entry, i) => {
    if (isOpen(entry) && start === null) start = i;
    const runEnds = start !== null && (i === WEEK.length - 1 || !isOpen(WEEK[i + 1]));
    if (runEnds) {
      ranges.push(
        start === i ? WEEK[i][1] : `${WEEK[start][1]}–${WEEK[i][1]}`
      );
      start = null;
    }
  });

  return ranges.join(", ");
}

export function todaysHours(openingHours) {
  const now = new Date();
  return (
    (openingHours && openingHours[DAYS[now.getDay()]]) || "Hours unavailable"
  );
}
