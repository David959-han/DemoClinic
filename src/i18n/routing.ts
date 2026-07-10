import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["ar", "en", "uz"],
  defaultLocale: "ar",
  localePrefix: "always",
  localeDetection: false,
});
