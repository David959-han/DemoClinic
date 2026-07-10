const LOCALE_MAP: Record<string, string> = {
  uz: "uz-UZ",
  en: "en-US",
  ar: "ar-SA",
};

export function formatDate(
  dateStr: string | null | undefined,
  locale: string,
  calendarType: "gregorian" | "hijri" = "gregorian"
): string {
  if (!dateStr) return "—";
  const date = new Date(dateStr + "T00:00:00");
  if (isNaN(date.getTime())) return "—";

  if (calendarType === "hijri") {
    const intlLocale =
      locale === "ar"
        ? "ar-SA-u-ca-islamic-civil"
        : "en-US-u-ca-islamic-civil";
    return new Intl.DateTimeFormat(intlLocale, {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(date);
  }

  return new Intl.DateTimeFormat(LOCALE_MAP[locale] ?? "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

export function formatDateShort(
  dateStr: string | null | undefined,
  locale: string,
  calendarType: "gregorian" | "hijri" = "gregorian"
): string {
  if (!dateStr) return "—";
  const date = new Date(dateStr + "T00:00:00");
  if (isNaN(date.getTime())) return "—";

  if (calendarType === "hijri") {
    const intlLocale =
      locale === "ar"
        ? "ar-SA-u-ca-islamic-civil"
        : "en-US-u-ca-islamic-civil";
    return new Intl.DateTimeFormat(intlLocale, {
      month: "short",
      day: "numeric",
    }).format(date);
  }

  return new Intl.DateTimeFormat(LOCALE_MAP[locale] ?? "en-US", {
    month: "short",
    day: "numeric",
  }).format(date);
}
