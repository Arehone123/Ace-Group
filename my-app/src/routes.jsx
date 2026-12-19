import Layout from "./Layout";
import About from "./pages/About";
import Contact from "./pages/Contact";
import EdTech from "./pages/EdTech";
import Events from "./pages/Events";
import ForOrganisations from "./pages/ForOrganisations";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Register from "./pages/Register";
import Tutoring from "./pages/Tutoring";
import DeliveryTimeline from "./pages/legal/DeliveryTimeline";
import PrivacyPolicy from "./pages/legal/PrivacyPolicy";
import RefundPolicy from "./pages/legal/RefundPolicy";
import TermsOfService from "./pages/legal/TermsOfService";

export const routes = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "tutoring", element: <Tutoring /> },
      { path: "events", element: <Events /> },
      { path: "edtech", element: <EdTech /> },
      { path: "for-organisations", element: <ForOrganisations /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      { path: "register", element: <Register /> },
      { path: "privacy-policy", element: <PrivacyPolicy /> },
      { path: "terms-of-service", element: <TermsOfService /> },
      { path: "refund-policy", element: <RefundPolicy /> },
      { path: "delivery-timeline", element: <DeliveryTimeline /> },
      // Prerendered to dist/404.html, which Vercel serves with a 404 status
      // for any path that has no page.
      { path: "404", element: <NotFound /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];
