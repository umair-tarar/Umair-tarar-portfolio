import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

export function HashScroll() {
  const location = useLocation();
  const first = useRef(true);
  const prevPath = useRef(location.pathname);

  useEffect(() => {
    const { hash, pathname } = location;
    // Never scroll on first mount: the old code smooth-scrolled to top on
    // load, which dragged the page back to the hero if the user had
    // already started scrolling.
    if (first.current) {
      first.current = false;
      prevPath.current = pathname;
      if (!hash) return;
    }
    if (hash) {
      const id = hash.replace("#", "");
      const t = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: "smooth" });
      }, 0);
      prevPath.current = pathname;
      return () => clearTimeout(t);
    }
    if (prevPath.current !== pathname) window.scrollTo({ top: 0 });
    prevPath.current = pathname;
  }, [location.hash, location.pathname]);

  return null;
}
