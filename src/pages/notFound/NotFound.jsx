import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft } from "lucide-react";
import darkImage from "/images/404-dark.jpg";
import lightImage from "/images/404.jpg";
import { ROUTES } from "../../app/provider/router";

const NotFound = () => {
  const { t } = useTranslation();
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    const handleStorageChange = () => {
      setDarkMode(localStorage.getItem("theme") === "dark");
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-12 text-center">
      <img
        src={darkMode ? darkImage : lightImage}
        alt="404 Not Found"
        className="w-full max-w-md rounded-2xl mb-6 object-contain"
      />
      <h1 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
        {t("notFound.title")}
      </h1>
      <p className="text-slate-600 dark:text-slate-400 max-w-md mb-8">
        {t("notFound.desc")}
      </p>
      <Link
        to={ROUTES.HOME}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#00959B] hover:bg-[#007d82] text-white font-semibold transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{t("backHome")}</span>
      </Link>
    </div>
  );
};

export default NotFound;
