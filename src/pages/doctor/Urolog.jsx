import React from "react";
import { Link } from "react-router-dom";
import doctor from "/doctor/urolog-doc.webp";
import { CheckCircle2, Phone, ShieldCheck } from "lucide-react";
import { FaTelegramPlane } from "react-icons/fa";
import ServicePrice from "../../components/price/ServicePrice";
import { useTranslation } from "react-i18next";
import { ROUTES } from "../../app/provider/router";

const Urolog = () => {
  const { t } = useTranslation();

  const urologyServices = [
    "Полное обследование и лечение пациентов с доброкачественной гиперплазией предстательной железы",
    "Ранняя диагностика рака предстательной железы (УЗИ, ТРУЗИ, определение ПСА)",
    "Лечение инфекций мочевыводящих путей, уретритов, простатитов",
    "Лечение и профилактика мочекаменной болезни",
    "Комплексное лечение острых и хронических заболеваний почек и мочевого пузыря",
    "Диагностика и лечение мужского бесплодия",
  ];

  const prices = [
    { type: "Birlamchi urolog ko'rigi (maslahat)", price: "110 000" },
    { type: "Qayta urolog ko'rigi", price: "60 000" },
    { type: "Urologik prostata massaji", price: "50 000" },
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#E1FDFE]/70 via-white to-teal-50/40 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 py-14 border-b border-slate-200/70 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00959B]/10 text-[#00959B] text-sm font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>{t("urologPage.badge")}</span>
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight">
              {t("urologPage.title")}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {t("urologPage.desc")}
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
              src={doctor}
              alt="Urolog"
              className="w-72 sm:w-80 rounded-3xl shadow-2xl border-4 border-white dark:border-slate-800 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Services & Doctor Card */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {t("urologPage.servicesTitle")}
          </h2>
          <div className="space-y-3">
            {urologyServices.map((srv, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#00959B] shrink-0 mt-0.5" />
                <span className="text-slate-700 dark:text-slate-300">{srv}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-8 rounded-3xl bg-[#E1FDFE] dark:bg-slate-900 border border-teal-200 dark:border-slate-800 flex flex-col items-center text-center space-y-4">
          <img
            src={doctor}
            alt="Allayorov Javohir"
            className="w-36 h-36 rounded-full object-cover border-4 border-white dark:border-slate-800 shadow-md"
          />
          <div>
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Allayorov Javohir
            </h3>
            <p className="text-sm font-semibold text-[#00959B]">
              Vrach-urolog-xirurg
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              6+ yillik tajribaga ega yetakchi mutaxassis
            </p>
          </div>

          <div className="space-y-1.5 text-sm font-medium text-slate-700 dark:text-slate-300">
            <a href="tel:+998934301695" className="flex items-center justify-center gap-2 hover:text-[#00959B]">
              <Phone className="w-4 h-4 text-[#00959B]" />
              +998 93 430 16 95
            </a>
            <a href="tel:+998905305033" className="flex items-center justify-center gap-2 hover:text-[#00959B]">
              <Phone className="w-4 h-4 text-[#00959B]" />
              +998 90 530 50 33
            </a>
          </div>

          <a
            href="https://t.me/support"
            target="_blank"
            rel="noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#00959B] hover:bg-[#007d82] text-white font-semibold transition-colors"
          >
            <FaTelegramPlane className="w-4 h-4" />
            <span>{t("urologPage.askTelegram")}</span>
          </a>
        </div>
      </section>

      {/* Prices */}
      <section className="pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white mb-8">
          {t("urologPage.priceTitle")}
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

export default Urolog;
