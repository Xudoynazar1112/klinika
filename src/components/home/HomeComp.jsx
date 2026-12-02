import React from "react";

const HomeComp = ({ icon: Icon, head, body }) => {
  return (
    <div className="group flex flex-col gap-4 p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300">
      <div className="w-14 h-14 rounded-2xl bg-[#00959B]/10 dark:bg-[#00959B]/20 text-[#00959B] flex items-center justify-center text-3xl group-hover:bg-[#00959B] group-hover:text-white transition-colors duration-300">
        <Icon />
      </div>
      <div>
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-2">
          {head}
        </h3>
        <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
          {body}
        </p>
      </div>
    </div>
  );
};

export default HomeComp;
