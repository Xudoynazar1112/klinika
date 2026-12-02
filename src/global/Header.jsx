import React, { useEffect, useState } from "react";
import logo from "/images/logo.png";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, Moon, Phone, Sun, X, Globe } from "lucide-react";
import { useTranslation } from "react-i18next";
import { ROUTES } from "../app/provider/router";

const Header = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  const currentLang = (i18n.language || localStorage.getItem("i18nextLng") || "uz").slice(0, 2);

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    localStorage.setItem("theme", next ? "dark" : "light");
    window.dispatchEvent(new Event("storage"));
  };

  const handleLanguageChange = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("i18nextLng", lang);
  };

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? "text-[#00959B] bg-[#00959B]/10 dark:bg-[#00959B]/20"
        : "text-slate-700 dark:text-slate-200 hover:text-[#00959B] dark:hover:text-[#00959B] hover:bg-slate-100/70 dark:hover:bg-slate-800/60"
    }`;

  const serviceLinks = [
    { to: ROUTES.SERVICES, label: t("header.allServices") },
    { to: ROUTES.LOR, label: t("header.services.lor") },
    { to: ROUTES.UZI, label: t("header.services.uzi") },
    { to: ROUTES.EKG, label: t("header.services.ekg") },
    { to: "/urolog", label: t("header.services.urolog") },
  ];

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/85 dark:bg-slate-950/85 border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to={ROUTES.HOME} className="flex items-center gap-3 shrink-0">
            <img src={logo} alt="Estelife Medical Center" className="h-11 md:h-14 w-auto object-contain" />
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="font-display font-bold text-base md:text-lg text-slate-900 dark:text-white tracking-tight">
                Estelife
              </span>
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#00959B]">
                Medical Center
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            <NavLink to={ROUTES.HOME} end className={navLinkClass}>
              {t("header.home")}
            </NavLink>
            <NavLink to={ROUTES.ABOUT} className={navLinkClass}>
              {t("header.haqida")}
            </NavLink>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  [ROUTES.SERVICES, ROUTES.LOR, ROUTES.UZI, ROUTES.EKG, "/urolog"].includes(
                    location.pathname
                  )
                    ? "text-[#00959B] bg-[#00959B]/10 dark:bg-[#00959B]/20"
                    : "text-slate-700 dark:text-slate-200 hover:text-[#00959B] hover:bg-slate-100/70 dark:hover:bg-slate-800/60"
                }`}
              >
                {t("header.xizmatlar")}
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {servicesOpen && (
                <div className="absolute left-0 top-full pt-2 w-56 z-50">
                  <div className="rounded-xl bg-white dark:bg-slate-900 shadow-xl border border-slate-200 dark:border-slate-800 py-2 overflow-hidden">
                    {serviceLinks.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="block px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-[#00959B] hover:text-white transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink to={ROUTES.CONTACT} className={navLinkClass}>
              {t("header.aloqa")}
            </NavLink>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language switcher */}
            <div className="flex items-center bg-slate-100 dark:bg-slate-900 rounded-lg p-1 border border-slate-200/70 dark:border-slate-800">
              {["uz", "ru", "en"].map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => handleLanguageChange(lang)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold uppercase transition-all ${
                    currentLang === lang
                      ? "bg-white dark:bg-slate-800 text-[#00959B] shadow-sm"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            {/* Theme toggle */}
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label="Toggle theme"
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-amber-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors border border-slate-200/70 dark:border-slate-800"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Call CTA */}
            <a
              href="tel:+998991100033"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#00959B] hover:bg-[#007d82] text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>{t("call")}</span>
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label="Toggle theme"
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-amber-400"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-100"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-5 space-y-4 shadow-xl">
          <div className="flex flex-col space-y-1">
            <NavLink to={ROUTES.HOME} end className={navLinkClass}>
              {t("header.home")}
            </NavLink>
            <NavLink to={ROUTES.ABOUT} className={navLinkClass}>
              {t("header.haqida")}
            </NavLink>
            <div className="px-3 py-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                {t("header.xizmatlar")}
              </p>
              <div className="flex flex-col space-y-1 pl-2 border-l-2 border-[#00959B]/30">
                {serviceLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="py-1.5 px-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-[#00959B]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <NavLink to={ROUTES.CONTACT} className={navLinkClass}>
              {t("header.aloqa")}
            </NavLink>
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900 rounded-lg p-1">
              <Globe className="w-4 h-4 text-slate-400 ml-1.5" />
              {["uz", "ru", "en"].map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => handleLanguageChange(lang)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold uppercase ${
                    currentLang === lang
                      ? "bg-white dark:bg-slate-800 text-[#00959B] shadow-sm"
                      : "text-slate-500 dark:text-slate-400"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            <a
              href="tel:+998991100033"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#00959B] text-white text-sm font-semibold"
            >
              <Phone className="w-4 h-4" />
              <span>+998 99 110 00 33</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
