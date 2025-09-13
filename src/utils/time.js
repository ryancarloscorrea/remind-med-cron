// Utilities for time handling with timezone and ± tolerance window (no external deps)

const MINUTES_PER_DAY = 24 * 60;

export function validateTimeString(timeString) {
  // Accepts HH:mm (00-23):(00-59)
  return /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(String(timeString || ""));
}

export function timeStringToMinutes(timeString) {
  const [hh, mm] = timeString.split(":").map((v) => parseInt(v, 10));
  return hh * 60 + mm;
}

export function getNowMinutesInTimezone(timeZone = "UTC") {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const parts = formatter.formatToParts(new Date());
  const hour = parseInt(parts.find((p) => p.type === "hour").value, 10);
  const minute = parseInt(parts.find((p) => p.type === "minute").value, 10);
  return hour * 60 + minute;
}

export function isNowWithinTolerance(scheduleHHmm, timeZone = "UTC", toleranceMinutes = 5) {
  if (!validateTimeString(scheduleHHmm)) return false;
  const now = getNowMinutesInTimezone(timeZone);
  const target = timeStringToMinutes(scheduleHHmm);
  const diff = Math.abs(now - target);
  const wrapAroundDiff = Math.min(diff, MINUTES_PER_DAY - diff);
  return wrapAroundDiff <= toleranceMinutes;
}

export function findMatchingSchedules(schedules, timeZone = "UTC", toleranceMinutes = 5) {
  if (!Array.isArray(schedules)) return [];
  return schedules.filter((t) => validateTimeString(t) && isNowWithinTolerance(t, timeZone, toleranceMinutes));
}


