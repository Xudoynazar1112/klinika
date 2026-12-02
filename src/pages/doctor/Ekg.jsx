import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { CheckCircle2, HeartPulse, Phone } from "lucide-react";
import ServicePrice from "../../components/price/ServicePrice";
import { ROUTES } from "../../app/provider/router";

const Ekg = () => {
  const { t } = useTranslation();

  const prices = [
    { type: "EKG (tahlil va xulosa bilan)", price: "60 000" },
    { type: "Kardiolog maslahati", price: "120 000" },
    { type: "Kardiolog qayta maslahati", price: "60 000" },
    { type: "Exokardiografiya (Yurak UZI)", price: "150 000" },
    { type: "Xolter monitoring (24 soat)", price: "220 000" },
    { type: "Qon bosimi monitoringi (SMAD)", price: "180 000" },
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#E1FDFE]/70 via-white to-teal-50/40 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 py-14 border-b border-slate-200/70 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00959B]/10 text-[#00959B] text-sm font-semibold">
              <HeartPulse className="w-4 h-4" />
              <span>{t("ekgPage.badge")}</span>
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight">
              {t("ekgPage.title")}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {t("ekgPage.desc")}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to={ROUTES.CONTACT}
                className="px-6 py-3 rounded-xl bg-[#00959B] hover:bg-[#007d82] text-white font-semibold shadow-sm transition-all"
              >
                {t("bookAppointment")}
              </Link>
              <a
                href="tel:+998991100033"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-semibold hover:border-[#00959B] transition-all"
              >
                <Phone className="w-4 h-4 text-[#00959B]" />
                <span>{t("call")}</span>
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src="/doctor/Экг.jpg"
              alt="EKG Heart Diagnostics"
              className="w-full max-w-lg h-[340px] sm:h-[400px] object-cover rounded-3xl shadow-2xl border-4 border-white dark:border-slate-800"
            />
          </div>
        </div>
      </section>

      {/* When to get EKG */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-6">
            {t("ekgPage.whenTitle")}
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {t("ekgPage.whenList", { returnObjects: true }).map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#00959B] shrink-0 mt-0.5" />
                <span className="text-slate-700 dark:text-slate-300">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prices */}
      <section className="pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white mb-8">
          {t("ekgPage.priceTitle")}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {prices.map((item, idx) => (
            <ServicePrice key={idx} type={item.type} price={item.price} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Ekg;
