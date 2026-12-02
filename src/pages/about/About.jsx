import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Award, CheckCircle2, Clock, HeartHandshake, Microscope, ArrowRight } from "lucide-react";
import { ROUTES } from "../../app/provider/router";

const About = () => {
  const { t } = useTranslation();

  const highlights = [
    {
      icon: Clock,
      title: t("homeComp.head1"),
      desc: t("homeComp.body1"),
    },
    {
      icon: Microscope,
      title: t("homeComp.head2"),
      desc: t("homeComp.body2"),
    },
    {
      icon: HeartHandshake,
      title: t("homeComp.head3"),
      desc: t("homeComp.body3"),
    },
  ];

  return (
    <div className="w-full">
      {/* Page Hero */}
      <section className="bg-gradient-to-br from-[#E1FDFE]/70 via-white to-teal-50/40 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 py-14 md:py-20 border-b border-slate-200/70 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00959B]/10 text-[#00959B] text-sm font-semibold">
                <Award className="w-4 h-4" />
                <span>Estelife Medical Center</span>
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight">
                {t("klinika.head")}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                {t("klinika.body1")}
              </p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {t("klinika.body2")}
              </p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {t("klinika.body3")}
              </p>
            </div>

            <div className="relative">
              <img
                src="/doctor/collegee.jpg"
                alt="Estelife Medical Center Team"
                className="w-full h-[360px] sm:h-[460px] object-cover rounded-3xl shadow-2xl border-4 border-white dark:border-slate-800"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          <div className="lg:col-span-1 p-8 rounded-3xl bg-[#00959B] text-white flex flex-col justify-between shadow-lg">
            <div>
              <h2 className="font-display text-2xl font-bold mb-4">
                {t("klinika.missionTitle")}
              </h2>
              <p className="text-teal-50 leading-relaxed">
                {t("klinika.missionDesc")}
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-white/20">
              <Link
                to={ROUTES.CONTACT}
                className="inline-flex items-center gap-2 font-semibold text-white hover:underline"
              >
                <span>{t("bookAppointment")}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-5">
            {t("klinika.values", { returnObjects: true }).map((val, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-[#00959B]/10 text-[#00959B] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <p className="font-display font-semibold text-slate-900 dark:text-white pt-1.5">
                  {val}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Pillars */}
      <section className="py-12 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card"
              >
                <div className="w-12 h-12 rounded-xl bg-[#00959B]/10 text-[#00959B] flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default About;
