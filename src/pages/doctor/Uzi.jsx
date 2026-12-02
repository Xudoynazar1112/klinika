import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Activity, CheckCircle2, Info, Phone } from "lucide-react";
import ServicePrice from "../../components/price/ServicePrice";
import { ROUTES } from "../../app/provider/router";

const Uzi = () => {
  const { t } = useTranslation();

  const prices = [
    { type: "Qorin bo'shlig'i kompleks UZI", price: "120 000" },
    { type: "Buyrak va siydik pufagi UZI", price: "80 000" },
    { type: "Qalqonsimon bez UZI", price: "80 000" },
    { type: "Kichik chanoq a'zolari UZI", price: "100 000" },
    { type: "Homiladorlik skriningi (Doppler)", price: "140 000" },
    { type: "Exokardiografiya (Yurak UZI)", price: "150 000" },
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#E1FDFE]/70 via-white to-teal-50/40 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 py-14 border-b border-slate-200/70 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00959B]/10 text-[#00959B] text-sm font-semibold">
              <Activity className="w-4 h-4" />
              <span>{t("uziPage.badge")}</span>
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight">
              {t("uziPage.title")}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {t("uziPage.desc")}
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
              src="/doctor/Узи.jpg"
              alt="UZI Diagnostics"
              className="w-full max-w-lg h-[340px] sm:h-[400px] object-cover rounded-3xl shadow-2xl border-4 border-white dark:border-slate-800"
            />
          </div>
        </div>
      </section>

      {/* What We Examine & Preparation */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-6">
            {t("uziPage.typesTitle")}
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {t("uziPage.types", { returnObjects: true }).map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#00959B] shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base text-slate-700 dark:text-slate-300">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-8 rounded-3xl bg-[#E1FDFE] dark:bg-slate-900 border border-teal-200 dark:border-slate-800 flex flex-col justify-between">
          <div>
            <div className="w-11 h-11 rounded-xl bg-[#00959B] text-white flex items-center justify-center mb-4">
              <Info className="w-6 h-6" />
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-3">
              {t("uziPage.prepTitle")}
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {t("uziPage.prepDesc")}
            </p>
          </div>
        </div>
      </section>

      {/* Prices */}
      <section className="pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white mb-8">
          {t("uziPage.priceTitle")}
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

export default Uzi;
