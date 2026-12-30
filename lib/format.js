// Formats an ISO date (YYYY-MM-DD) as "October 18, 2026". UTC keeps server and client output identical.
export const formatDate = (iso, options = { month: "long", day: "numeric", year: "numeric" }) =>
  new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" }).format(new Date(iso));

export const formatMonthYear = (iso) => formatDate(iso, { month: "long", year: "numeric" });
