import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

const messageLoaders = {
  uz: () => import("../../messages/uz.json"),
  en: () => import("../../messages/en.json"),
  ar: () => import("../../messages/ar.json"),
} as const;

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !routing.locales.includes(locale as "uz" | "en" | "ar")) {
    locale = routing.defaultLocale;
  }

  const loader = messageLoaders[locale as keyof typeof messageLoaders];
  const messages = (await loader()).default;

  return { locale, messages };
});
