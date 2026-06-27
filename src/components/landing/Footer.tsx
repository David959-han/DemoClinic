import { Activity } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

export async function Footer() {
  const t = await getTranslations("footer");
  const tc = await getTranslations("common");

  const cats = [t("cat0"), t("cat1"), t("cat2"), t("cat3")];
  const linkKeys = ["product", "company", "support", "legal"] as const;

  return (
    <footer className="bg-ink border-t border-white/5 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 gradient-purple rounded-xl flex items-center justify-center shadow-purple">
                <Activity className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-white font-bold text-lg">{tc("appName")}</span>
            </div>
            <p className="text-cream-muted text-sm leading-relaxed mb-6">{t("description")}</p>
            <div className="flex gap-3">
              {["T", "L", "G", "Y"].map((icon) => (
                <div key={icon} className="w-9 h-9 rounded-xl bg-white/5 hover:bg-purple/20 border border-white/8 hover:border-purple/30 flex items-center justify-center text-cream-muted hover:text-white transition-all text-xs font-bold cursor-pointer">
                  {icon}
                </div>
              ))}
            </div>
          </div>

          {cats.map((cat, ci) => (
            <div key={ci}>
              <h4 className="text-white font-semibold text-sm mb-4">{cat}</h4>
              <ul className="space-y-2.5">
                {[0, 1, 2, 3].map((li) => (
                  <li key={li}>
                    <a href="#" className="text-cream-muted hover:text-white text-sm transition-colors">
                      {t(`links.${linkKeys[ci]}.${li}`)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cream-muted text-sm">
            © 2025 {tc("appName")}. {t("copyright")}
          </p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-400 text-xs font-medium">{t("systemStatus")}</span>
            </div>
            <div className="text-cream-muted text-xs">🇺🇿 {t("madeIn")}</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
