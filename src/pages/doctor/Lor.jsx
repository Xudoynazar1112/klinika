import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ClipboardCheck,
  Microscope,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import ServicePrice from "../../components/price/ServicePrice";
import { ROUTES } from "../../app/provider/router";

const Lor = () => {
  const { t } = useTranslation();

  const prices = [
    { type: "Burun ichi blokadasi", price: "70 000" },
    { type: "Burunni yuvish", price: "70 000" },
    { type: "Eshitish naychasini puflash", price: "40 000" },
    { type: "Hiqildoqqa shifobaxsh eritmalarni quyish", price: "60 000" },
    { type: "Ingalyasiya / tubus", price: "30 000" },
    { type: "Kompress", price: "25 000" },
    { type: "Limfotrop in'yeksiya", price: "70 000" },
    { type: "LOR maslahati", price: "110 000" },
    { type: "LOR shifokorining qayta maslahati", price: "55 000" },
    { type: "Quloq orqasiga in'yeksiya", price: "40 000" },
    { type: "Quloq/tomoq/burundan begona jismni olish", price: "100 000" },
    { type: "Quloqni yuvish", price: "70 000" },
  ];

  const stepIcons = [Stethoscope, Microscope, ClipboardCheck, ShieldCheck];
  const steps = t("lorPage.steps", { returnObjects: true });

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#E1FDFE]/70 via-white to-teal-50/40 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 py-14 border-b border-slate-200/70 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00959B]/10 text-[#00959B] text-sm font-semibold">
              <Sparkles className="w-4 h-4" />
              <span>{t("lorPage.badge")}</span>
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight">
              {t("lorPage.title")}
            </h1>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {t("lorPage.p1")}
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {t("lorPage.p2")}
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
              src="/images/doctor.jpg"
              alt="LOR Doctor"
              className="w-full max-w-md h-[360px] sm:h-[420px] object-cover rounded-3xl shadow-2xl border-4 border-white dark:border-slate-800"
            />
          </div>
        </div>
      </section>

      {/* Price List */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-8">
          {t("lorPage.priceTitle")}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {prices.map((item, idx) => (
            <ServicePrice key={idx} type={item.type} price={item.price} />
          ))}
        </div>
      </section>

      {/* Steps */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/40 border-t border-slate-200/70 dark:border-slate-800/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-center text-slate-900 dark:text-white mb-12">
            {t("lorPage.stepsTitle")}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, idx) => {
              const Icon = stepIcons[idx] || Stethoscope;
              return (
                <div
                  key={idx}
                  className="relative p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card flex flex-col items-center text-center"
                >
                  <span className="absolute top-4 right-4 text-xs font-bold text-slate-400">
                    0{idx + 1}
                  </span>
                  <div className="w-14 h-14 rounded-2xl bg-[#00959B]/10 text-[#00959B] flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Lor;
