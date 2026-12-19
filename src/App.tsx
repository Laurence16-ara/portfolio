import { useEffect, useRef } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigationType } from "react-router-dom";
import Index from "./pages/Index";
import ProjectPage from "./pages/Project";
import NotFound from "./pages/NotFound";

/* Scrolls to the top on a new page, or to #section when the link has one
   (e.g. "/#contact" from a project page). Back/forward keeps your place. */
function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const navType = useNavigationType();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    const firstLoad = lastPath.current === null;
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;

    if (navType === "POP" && !firstLoad) return;

    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const behavior: ScrollBehavior = samePage ? "smooth" : "instant";
      const go = () => document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
      go();
      // Images above can finish loading and push the section down:
      // once the scroll has finished, check and line it up again.
      let done = false;
      const settle = () => {
        if (done) return;
        done = true;
        const el = document.getElementById(id);
        const offset = el ? parseFloat(getComputedStyle(el).scrollMarginTop) || 0 : 0;
        if (el && Math.abs(el.getBoundingClientRect().top - offset) > 4) {
          el.scrollIntoView({ behavior: "instant", block: "start" });
        }
      };
      const onEnd = () => window.setTimeout(settle, 60);
      window.addEventListener("scrollend", onEnd, { once: true });
      const fallback = window.setTimeout(settle, samePage ? 1600 : 400);
      return () => {
        done = true;
        window.removeEventListener("scrollend", onEnd);
        window.clearTimeout(fallback);
      };
    }

    if (!samePage) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, key, navType]);

  return null;
}

const App = () => (
  <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <ScrollManager />
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/work/:slug" element={<ProjectPage />} />
      {/* old pages from the previous site now land on the contact section */}
      <Route path="/discovery-call" element={<Navigate to="/#book" replace />} />
      <Route path="/thank-you" element={<Navigate to="/#contact" replace />} />
      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default App;
