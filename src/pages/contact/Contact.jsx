import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import axios from "axios";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send, User } from "lucide-react";

const Contact = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = t("contact.errorName");
    }
    const cleanPhone = formData.phone.replace(/[\s\-()]/g, "");
    if (!cleanPhone) {
      newErrors.phone = t("contact.errorPhoneReq");
    } else if (!/^\+?[0-9]{9,13}$/.test(cleanPhone)) {
      newErrors.phone = t("contact.errorPhoneInvalid");
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await axios.post("https://api.estelifemed.uz/api/customers/", formData);
      if (response.status === 201 || response.status === 200) {
        setSubmitSuccess(true);
        setFormData({ name: "", phone: "" });
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitError(t("contact.errorSubmit"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const infoItems = [
    {
      icon: Phone,
      label: t("contact.phoneLabelInfo"),
      content: (
        <div className="flex flex-col space-y-1">
          <a href="tel:+998991100033" className="hover:text-[#00959B] transition-colors font-medium">
            +998 (99) 110-00-33
          </a>
          <a href="tel:+998991100030" className="hover:text-[#00959B] transition-colors font-medium">
            +998 (99) 110-00-30
          </a>
        </div>
      ),
    },
    {
      icon: MapPin,
      label: t("contact.addressLabel"),
      content: <p>{t("contact.addressValue")}</p>,
    },
    {
      icon: Clock,
      label: t("contact.hoursLabel"),
      content: <p>{t("contact.hoursValue")}</p>,
    },
    {
      icon: Mail,
      label: t("contact.emailLabel"),
      content: (
        <a
          href="mailto:esterlifemedicalcenter@gmail.com"
          className="hover:text-[#00959B] transition-colors break-all"
        >
          esterlifemedicalcenter@gmail.com
        </a>
      ),
    },
  ];

  return (
    <div className="w-full bg-gradient-to-br from-[#E1FDFE]/60 via-white to-teal-50/30 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">
            {t("contact.title")}
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            {t("contact.subtitle")}
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Contact Info Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card space-y-6">
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                {t("contact.infoTitle")}
              </h2>
              <div className="space-y-5">
                {infoItems.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-[#00959B]/10 text-[#00959B] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="text-sm">
                        <p className="font-semibold text-slate-900 dark:text-white mb-0.5">
                          {item.label}
                        </p>
                        <div className="text-slate-600 dark:text-slate-400">{item.content}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Appointment Form Column */}
          <div className="lg:col-span-3">
            <div className="p-6 sm:p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-6">
                {t("contact.formTitle")}
              </h2>

              {submitSuccess ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {t("contact.successTitle")}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                    {t("contact.successDesc")}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitSuccess(false)}
                    className="mt-4 px-6 py-3 rounded-xl bg-[#00959B] hover:bg-[#007d82] text-white font-semibold transition-colors"
                  >
                    {t("contact.sendAnother")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {submitError && (
                    <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm font-medium">
                      {submitError}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2"
                    >
                      {t("contact.nameLabel")}
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <User className="w-5 h-5" />
                      </div>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={t("contact.namePlaceholder")}
                        className={`w-full pl-11 pr-4 py-3.5 rounded-xl border ${
                          errors.name
                            ? "border-red-500 focus:ring-red-500"
                            : "border-slate-200 dark:border-slate-700 focus:ring-[#00959B]"
                        } bg-slate-50 dark:bg-slate-800/70 text-slate-900 dark:text-white focus:outline-none focus:ring-2 transition-all`}
                      />
                    </div>
                    {errors.name && (
                      <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2"
                    >
                      {t("contact.phoneLabel")}
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <Phone className="w-5 h-5" />
                      </div>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder={t("contact.phonePlaceholder")}
                        className={`w-full pl-11 pr-4 py-3.5 rounded-xl border ${
                          errors.phone
                            ? "border-red-500 focus:ring-red-500"
                            : "border-slate-200 dark:border-slate-700 focus:ring-[#00959B]"
                        } bg-slate-50 dark:bg-slate-800/70 text-slate-900 dark:text-white focus:outline-none focus:ring-2 transition-all`}
                      />
                    </div>
                    {errors.phone && (
                      <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.phone}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-[#00959B] hover:bg-[#007d82] text-white font-semibold text-base shadow-lg shadow-[#00959B]/25 transition-all ${
                      isSubmitting ? "opacity-60 cursor-not-allowed" : ""
                    }`}
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? t("contact.submitting") : t("contact.submit")}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
