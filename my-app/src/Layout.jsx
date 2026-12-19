import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import StickyActions from "./components/StickyActions";

// Pages with the dark "poster" header (bootcamps and events).
const DARK_HEADER = ["/events"];

export default function Layout() {
  const location = useLocation();

  // Scroll to top (or to a hash target) on every route change.
  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.pathname, location.hash]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader dark={DARK_HEADER.includes(location.pathname)} />
      <main id="main" tabIndex="-1">
        <Outlet />
      </main>
      <SiteFooter />
      <StickyActions />
    </>
  );
}
