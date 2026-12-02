import { createBrowserRouter } from "react-router-dom";
import MainWrapper from "../../global/MainWrapper";
import Home from "../../pages/home/Home";
import About from "../../pages/about/About";
import Services from "../../pages/Services/Services";
import NotFound from "../../pages/notFound/NotFound";
import Lor from "../../pages/doctor/Lor";
import Contact from "../../pages/contact/Contact";
import Ekg from "../../pages/doctor/Ekg";
import Uzi from "../../pages/doctor/Uzi";
import Urolog from "../../pages/doctor/Urolog";

export const ROUTES = {
  HOME: "/",
  SERVICES: "/services",
  LOR: "/lor",
  EKG: "/ekg",
  UZI: "/uzi",
  UROLOG: "/urolog",
  CONTACT: "/contact",
  ABOUT: "/about",
};

const routes = [
  {
    path: ROUTES.HOME,
    element: <Home />,
  },
  {
    path: ROUTES.SERVICES,
    element: <Services />,
  },
  {
    path: ROUTES.LOR,
    element: <Lor />,
  },
  {
    path: ROUTES.EKG,
    element: <Ekg />,
  },
  {
    path: ROUTES.UZI,
    element: <Uzi />,
  },
  {
    path: ROUTES.UROLOG,
    element: <Urolog />,
  },
  {
    path: ROUTES.CONTACT,
    element: <Contact />,
  },
  {
    path: ROUTES.ABOUT,
    element: <About />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

const router = createBrowserRouter(MainWrapper(routes));

export default router;
