import React from "react";
import { useTranslation } from "react-i18next";

const ServicePrice = ({ type, price }) => {
  const { t } = useTranslation();

  return (
    <div className="group flex justify-between items-center gap-4 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:border-[#00959B] hover:bg-[#00959B] hover:text-white transition-all duration-300">
      <p className="font-medium text-sm sm:text-base text-slate-800 dark:text-slate-200 group-hover:text-white leading-snug">
        {type}
      </p>
      <span className="shrink-0 font-display font-bold text-sm sm:text-base px-3 py-1.5 rounded-xl bg-[#00959B]/10 text-[#00959B] dark:bg-[#00959B]/20 group-hover:bg-white/20 group-hover:text-white transition-colors">
        {price} {t("currency")}
      </span>
    </div>
  );
};

export default ServicePrice;
