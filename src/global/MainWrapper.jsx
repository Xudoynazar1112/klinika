import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import { ScrollRestoration } from "react-router-dom";

const MainWrapper = (routes) => {
  return routes.map((route) => ({
    ...route,
    element: (
      <div className="flex flex-col min-h-screen w-full bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
        <ScrollRestoration />
        <Header />
        <main className="flex-1 w-full flex flex-col">
          {route.element}
        </main>
        <Footer />
      </div>
    ),
  }));
};

export default MainWrapper;
