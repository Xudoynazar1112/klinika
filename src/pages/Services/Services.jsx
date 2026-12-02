import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "../../app/provider/router";

const Services = () => {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: t("servicesPage.categories.all") },
    { id: "diagnostics", label: t("servicesPage.categories.diagnostics") },
    { id: "specialists", label: t("servicesPage.categories.specialists") },
    { id: "therapy", label: t("servicesPage.categories.therapy") },
  ];

  const servicesList = [
    {
      id: "lor",
      category: "specialists",
      title: t("servicesPage.items.lor.title"),
      desc: t("servicesPage.items.lor.desc"),
      image: "/images/doctor.jpg",
      to: ROUTES.LOR,
    },
    {
      id: "uzi",
      category: "diagnostics",
      title: t("servicesPage.items.uzi.title"),
      desc: t("servicesPage.items.uzi.desc"),
      image: "/doctor/Узи.jpg",
      to: ROUTES.UZI,
    },
    {
      id: "ekg",
      category: "diagnostics",
      title: t("servicesPage.items.ekg.title"),
      desc: t("servicesPage.items.ekg.desc"),
      image: "/doctor/Экг.jpg",
      to: ROUTES.EKG,
    },
    {
      id: "urolog",
      category: "specialists",
      title: t("servicesPage.items.urolog.title"),
      desc: t("servicesPage.items.urolog.desc"),
      image: "/doctor/Уролог.jpg",
      to: ROUTES.UROLOG,
    },
    {
      id: "terapevt",
      category: "specialists",
      title: t("servicesPage.items.terapevt.title"),
      desc: t("servicesPage.items.terapevt.desc"),
      image: "/doctor/Терапевт.jpg",
      to: ROUTES.CONTACT,
    },
    {
      id: "nevrolog",
      category: "specialists",
      title: t("servicesPage.items.nevrolog.title"),
      desc: t("servicesPage.items.nevrolog.desc"),
      image: "/doctor/nevrapatoliog.jpg",
      to: ROUTES.CONTACT,
    },
    {
      id: "ginekolog",
      category: "specialists",
      title: t("servicesPage.items.ginekolog.title"),
      desc: t("servicesPage.items.ginekolog.desc"),
      image: "/doctor/Гинеколог.png",
      to: ROUTES.CONTACT,
    },
    {
      id: "lab",
      category: "diagnostics",
      title: t("servicesPage.items.lab.title"),
      desc: t("servicesPage.items.lab.desc"),
      image: "/doctor/Лаборатория.jpg",
      to: ROUTES.CONTACT,
    },
    {
      id: "statsionar",
      category: "therapy",
      title: t("servicesPage.items.statsionar.title"),
      desc: t("servicesPage.items.statsionar.desc"),
      image: "/doctor/Стационар.jpg",
      to: ROUTES.CONTACT,
    },
  ];

  const filtered =
    activeCategory === "all"
      ? servicesList
      : servicesList.filter((item) => item.category === activeCategory);

  return (
    <div className="w-full">
      <section className="bg-gradient-to-br from-[#E1FDFE]/70 via-white to-teal-50/40 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 py-14 border-b border-slate-200/70 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
            {t("servicesPage.title")}
          </h1>
          <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto text-base sm:text-lg">
            {t("servicesPage.subtitle")}
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2.5 mt-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeCategory === cat.id
                    ? "bg-[#00959B] text-white shadow-md shadow-[#00959B]/20"
                    : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-[#00959B]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filtered.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              className="group flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
            >
              <div className="h-52 overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-2 group-hover:text-[#00959B] transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-sm font-semibold text-[#00959B]">
                  <span>{t("learnMore")}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Services;
