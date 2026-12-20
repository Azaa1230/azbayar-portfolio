import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import Lenis from "lenis";
import { Navbar } from "./components/Navbar";
import { Cursor } from "./components/Cursor";
import { Loader } from "./components/Loader";
import { Footer } from "./sections/Footer";
import { Home } from "./pages/Home";
import { CaseStudy } from "./pages/CaseStudy";
import { setLenis, scrollToTop, lockScroll, unlockScroll } from "./lib/scroll";
import { usePrefersReducedMotion } from "./hooks/useMedia";

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => { scrollToTop(true); }, [pathname]);
  return null;
}

function Shell() {
  const [loading, setLoading] = useState(true);
  const [ready, setReady] = useState(false);
  const reduced = usePrefersReducedMotion();
  const done = useCallback(() => { setLoading(false); setReady(true); unlockScroll(); }, []);

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    setLenis(lenis);
    lockScroll();
    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); setLenis(null); };
  }, [reduced]);

  return (
    <div className="grain">
      <a href="#main" className="sr-only z-[300] rounded bg-accent px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }}>
        Skip to content
      </a>
      <AnimatePresence>{loading && <Loader onDone={done} />}</AnimatePresence>
      <Cursor />
      <Navbar />
      <ScrollToTopOnRoute />
      <main id="main" tabIndex={-1} className="outline-none">
        <Routes>
          <Route path="/" element={<Home ready={ready} />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          <Route path="*" element={<Home ready={ready} />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Shell />
    </HashRouter>
  );
}
