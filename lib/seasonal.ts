export const holidayGiftDismissalCookie = "safari_utah_holiday_gift_dismissed";

export function isHolidayGiftSeason(date: Date = new Date()): boolean {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Denver",
    month: "numeric",
    day: "numeric",
  }).formatToParts(date);

  const month = Number(parts.find((part) => part.type === "month")?.value);
  const day = Number(parts.find((part) => part.type === "day")?.value);

  return month === 11 || month === 12 || (month === 1 && day <= 2);
}

// Midnight on January 9, 2027 in Salt Lake City (Mountain Standard Time).
const winterTourResumption = Date.parse("2027-01-09T00:00:00-07:00");

export function showWinterOperationsNotice(date: Date = new Date()): boolean {
  return date.getTime() < winterTourResumption;
}
