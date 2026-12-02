import React from "react";
import logo from "/images/logo.png";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Clock, Globe, Mail, MapPin, Phone } from "lucide-react";
import { FaTelegramPlane, FaInstagram, FaFacebook } from "react-icons/fa";
import { FiYoutube } from "react-icons/fi";
import { ROUTES } from "../app/provider/router";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="w-full bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 mt-auto">
      {/* Top Info + Map Card */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-8 p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#E1FDFE] to-teal-50 dark:from-slate-900 dark:to-slate-900/80 border border-teal-200/70 dark:border-slate-800 shadow-card">
          <div className="flex flex-col justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-6">
                {t("footer.clinicTitle")}
              </h2>

              <div className="space-y-4 text-slate-700 dark:text-slate-300 text-sm sm:text-base">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#00959B] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {t("footer.addressLabel")}{" "}
                    </span>
                    <span>{t("footer.address")}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#00959B] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {t("footer.hoursLabel")}{" "}
                    </span>
                    <span>{t("footer.hours")}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#00959B] shrink-0" />
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    <a
                      href="tel:+998991100033"
                      className="font-medium hover:text-[#00959B] transition-colors"
                    >
                      +998 (99) 110-00-33
                    </a>
                    <a
                      href="tel:+998991100030"
                      className="font-medium hover:text-[#00959B] transition-colors"
                    >
                      +998 (99) 110-00-30
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#00959B] shrink-0" />
                  <a
                    href="mailto:esterlifemedicalcenter@gmail.com"
                    className="hover:text-[#00959B] transition-colors break-all"
                  >
                    esterlifemedicalcenter@gmail.com
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-[#00959B] shrink-0" />
                  <a
                    href="https://estelifemed.uz"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#00959B] transition-colors"
                  >
                    https://estelifemed.uz
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="tel:+998991100033"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#00959B] hover:bg-[#007d82] text-white font-semibold shadow-sm transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>{t("call")}</span>
              </a>
              <Link
                to={ROUTES.CONTACT}
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-semibold border border-slate-200 dark:border-slate-700 hover:border-[#00959B] transition-all"
              >
                {t("bookAppointment")}
              </Link>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-700 min-h-[280px] lg:min-h-full shadow-sm">
            <iframe
              title="Estelife Medical Center Location"
              src="https://www.google.com/maps/embed?pb=!1m13!1m8!1m3!1d16085.118637508229!2d69.24815590937108!3d41.33500183876555!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNDHCsDIwJzAzLjQiTiA2OcKwMTUnMDMuMSJF!5e0!3m2!1sen!2s!4v1729940251670!5m2!1sen!2s"
              width="100%"
              height="100%"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[280px] border-0"
            />
          </div>
        </div>
      </div>

      {/* Bottom Links Bar */}
      <div className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-3">
              <Link to={ROUTES.HOME} className="flex items-center gap-2.5">
                <img src={logo} alt="Estelife logo" className="h-12 w-auto" />
                <span className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  Estelife Medical
                </span>
              </Link>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {t("footer.license")}
              </p>
            </div>

            <div>
              <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-white mb-4">
                {t("footer.quickLinks")}
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <Link to={ROUTES.HOME} className="hover:text-[#00959B] transition-colors">
                    {t("header.home")}
                  </Link>
                </li>
                <li>
                  <Link to={ROUTES.ABOUT} className="hover:text-[#00959B] transition-colors">
                    {t("header.haqida")}
                  </Link>
                </li>
                <li>
                  <Link to={ROUTES.SERVICES} className="hover:text-[#00959B] transition-colors">
                    {t("header.xizmatlar")}
                  </Link>
                </li>
                <li>
                  <Link to={ROUTES.CONTACT} className="hover:text-[#00959B] transition-colors">
                    {t("header.aloqa")}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-white mb-4">
                {t("footer.departments")}
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <Link to={ROUTES.LOR} className="hover:text-[#00959B] transition-colors">
                    {t("header.services.lor")}
                  </Link>
                </li>
                <li>
                  <Link to={ROUTES.UZI} className="hover:text-[#00959B] transition-colors">
                    {t("header.services.uzi")}
                  </Link>
                </li>
                <li>
                  <Link to={ROUTES.EKG} className="hover:text-[#00959B] transition-colors">
                    {t("header.services.ekg")}
                  </Link>
                </li>
                <li>
                  <Link to="/urolog" className="hover:text-[#00959B] transition-colors">
                    {t("header.services.urolog")}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-white mb-4">
                {t("footer.socials")}
              </h3>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://t.me/estelifemed"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Telegram"
                  className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-[#00959B] hover:text-white transition-all"
                >
                  <FaTelegramPlane className="w-5 h-5" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-[#00959B] hover:text-white transition-all"
                >
                  <FaInstagram className="w-5 h-5" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-[#00959B] hover:text-white transition-all"
                >
                  <FiYoutube className="w-5 h-5" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-[#00959B] hover:text-white transition-all"
                >
                  <FaFacebook className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} Estelife Medical Center. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
