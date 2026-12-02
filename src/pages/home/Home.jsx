import React from "react";
import doctor from "/doctor/main-page.jpg";
import { Link } from "react-router-dom";
import HomeComp from "../../components/home/HomeComp";
import { useTranslation } from "react-i18next";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  HeartPulse,
  Laptop,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import { ROUTES } from "../../app/provider/router";

const Home = () => {
  const { t } = useTranslation();

  const stats = [
    { value: t("home.stats.hours"), label: t("home.stats.hoursLabel") },
    { value: t("home.stats.doctors"), label: t("home.stats.doctorsLabel") },
    { value: t("home.stats.patients"), label: t("home.stats.patientsLabel") },
    { value: t("home.stats.directions"), label: t("home.stats.directionsLabel") },
  ];

  const featuredServices = [
    {
      title: t("servicesPage.items.lor.title"),
      desc: t("servicesPage.items.lor.desc"),
      to: ROUTES.LOR,
      icon: Stethoscope,
      image: "/images/doctor.jpg",
    },
    {
      title: t("servicesPage.items.uzi.title"),
      desc: t("servicesPage.items.uzi.desc"),
      to: ROUTES.UZI,
      icon: Activity,
      image: "/doctor/Узи.jpg",
    },
    {
      title: t("servicesPage.items.ekg.title"),
      desc: t("servicesPage.items.ekg.desc"),
      to: ROUTES.EKG,
      icon: HeartPulse,
      image: "/doctor/Экг.jpg",
    },
    {
      title: t("servicesPage.items.urolog.title"),
      desc: t("servicesPage.items.urolog.desc"),
      to: ROUTES.UROLOG,
      icon: ShieldCheck,
      image: "/doctor/Уролог.jpg",
    },
  ];

  const departments = [
    { img: "/doctor/Экг.jpg", title: "EKG", link: ROUTES.EKG },
    { img: "/doctor/Уролог.jpg", title: "Urologiya", link: ROUTES.UROLOG },
    { img: "/doctor/Узи.jpg", title: "UZI", link: ROUTES.UZI },
    { img: "/doctor/Терапевт.jpg", title: "Terapevt", link: ROUTES.SERVICES },
    { img: "/doctor/Стационар.jpg", title: "Statsionar", link: ROUTES.SERVICES },
    { img: "/doctor/Пульмонолог.jpg", title: "Pulmonolog", link: ROUTES.SERVICES },
    { img: "/doctor/Мскт.jpg", title: "MSKT", link: ROUTES.SERVICES },
    { img: "/doctor/endocrinology-2.jpg", title: "Endokrinolog", link: ROUTES.SERVICES },
    { img: "/doctor/kardiolog.jpg", title: "Kardiolog", link: ROUTES.EKG },
    { img: "/doctor/nevrapatoliog.jpg", title: "Nevropatolog", link: ROUTES.SERVICES },
    { img: "/doctor/Гинеколог.png", title: "Ginekolog", link: ROUTES.SERVICES },
    { img: "/doctor/Лаборатория.jpg", title: "Laboratoriya", link: ROUTES.SERVICES },
  ];

  return (
    <div className="w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#E1FDFE]/70 via-white to-teal-50/40 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div data-aos="fade-up" className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00959B]/10 dark:bg-[#00959B]/20 text-[#00959B] text-xs sm:text-sm font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>{t("home.badge")}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                {t("home.soglik")}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                {t("home.soglik-body")}
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to={ROUTES.CONTACT}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#00959B] hover:bg-[#007d82] text-white font-semibold shadow-lg shadow-[#00959B]/25 hover:shadow-xl transition-all"
                >
                  <span>{t("bookAppointment")}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="tel:+998991100033"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-semibold border border-slate-200 dark:border-slate-700 hover:border-[#00959B] transition-all"
                >
                  <Phone className="w-4 h-4 text-[#00959B]" />
                  <span>+998 99 110 00 33</span>
                </a>
              </div>

              {/* Stats bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-200/80 dark:border-slate-800">
                {stats.map((stat, idx) => (
                  <div key={idx}>
                    <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#00959B]">
                      {stat.value}
                    </div>
                    <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div data-aos="fade-left" className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800">
                <img
                  src={doctor}
                  alt="Estelife Medical Center Doctors"
                  className="w-full h-[340px] sm:h-[460px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
              </div>

              {/* Floating Status Card */}
              <div className="absolute -bottom-5 left-4 sm:left-8 bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-display font-bold text-sm text-slate-900 dark:text-white">
                    {t("home.statusTitle")}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t("home.statusDesc")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12" data-aos="fade-up">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
            {t("home.whyTitle")}
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            {t("home.whySubtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8" data-aos="fade-up">
          <HomeComp
            icon={Clock}
            head={t("homeComp.head1")}
            body={t("homeComp.body1")}
          />
          <HomeComp
            icon={Laptop}
            head={t("homeComp.head2")}
            body={t("homeComp.body2")}
          />
          <HomeComp
            icon={HeartPulse}
            head={t("homeComp.head3")}
            body={t("homeComp.body3")}
          />
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-200/70 dark:border-slate-800/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-2">
                {t("home.servicesTitle")}
              </h2>
              <p className="text-slate-600 dark:text-slate-400 max-w-xl">
                {t("home.servicesSubtitle")}
              </p>
            </div>
            <Link
              to={ROUTES.SERVICES}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#00959B] hover:underline shrink-0"
            >
              <span>{t("header.allServices")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map((srv, idx) => {
              const Icon = srv.icon;
              return (
                <Link
                  key={idx}
                  to={srv.to}
                  className="group flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={srv.image}
                      alt={srv.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-white/90 dark:bg-slate-900/90 backdrop-blur flex items-center justify-center text-[#00959B] shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-2 group-hover:text-[#00959B] transition-colors">
                        {srv.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3">
                        {srv.desc}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center text-sm font-semibold text-[#00959B]">
                      <span>{t("learnMore")}</span>
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Clinic Preview */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div data-aos="fade-right" className="relative">
            <img
              src="/doctor/collegee.jpg"
              alt="Estelife Medical Team"
              className="w-full h-[340px] sm:h-[440px] object-cover rounded-3xl shadow-xl"
            />
          </div>

          <div data-aos="fade-left" className="space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              {t("klinika.head")}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {t("klinika.body1")}
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {t("klinika.body2")}
            </p>

            <ul className="grid sm:grid-cols-2 gap-3 pt-2">
              {t("klinika.values", { returnObjects: true }).map((val, i) => (
                <li key={i} className="flex items-center gap-2.5 text-sm font-medium text-slate-800 dark:text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-[#00959B] shrink-0" />
                  <span>{val}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <Link
                to={ROUTES.ABOUT}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold hover:bg-[#00959B] dark:hover:bg-[#00959B] dark:hover:text-white transition-colors"
              >
                <span>{t("learnMore")}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Departments Carousel */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/40 border-t border-slate-200/70 dark:border-slate-800/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
              {t("home.departmentsTitle")}
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              {t("home.departmentsSubtitle")}
            </p>
          </div>

          <Swiper
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView="auto"
            spaceBetween={24}
            loop={true}
            pagination={{ clickable: true }}
            modules={[Autoplay, Pagination]}
            className="departments-swiper"
          >
            {departments.map((dept, idx) => (
              <SwiperSlide key={idx}>
                <Link
                  to={dept.link}
                  className="block rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card group"
                >
                  <div className="h-72 overflow-hidden">
                    <img
                      src={dept.img}
                      alt={dept.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 bg-[#00959B] text-white flex items-center justify-between">
                    <h3 className="font-display font-bold text-lg">{dept.title}</h3>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="rounded-3xl bg-gradient-to-r from-[#00959B] to-[#006769] p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center lg:text-left">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              {t("home.ctaTitle")}
            </h2>
            <p className="text-teal-50 max-w-2xl">{t("home.ctaDesc")}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 shrink-0">
            <Link
              to={ROUTES.CONTACT}
              className="px-6 py-3.5 rounded-xl bg-white text-[#006769] font-bold hover:bg-teal-50 transition-colors"
            >
              {t("bookAppointment")}
            </Link>
            <a
              href="tel:+998991100033"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold border border-white/30 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>{t("call")}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
