import { useEffect } from "react";

/** Fades sections in as they scroll into view (adds .is-visible to .reveal). */
export function useScrollReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (typeof IntersectionObserver === "undefined") {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    els.forEach((el) => observer.observe(el));
    // Sections below the fold stream in as separate chunks; watch for
    // their .reveal elements so they animate in too.
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.classList.contains("reveal")) observer.observe(node);
          node
            .querySelectorAll<HTMLElement>(".reveal:not(.is-visible)")
            .forEach((el) => observer.observe(el));
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      mo.disconnect();
    };
  }, []);
}

/** Gentle 3D tilt on elements with the "tilt" class (mouse devices only). */
export function useCardTilt() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const reset = (el: HTMLElement) => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--ty", "0px");
    };
    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>(".tilt");
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--ry", `${x * 8}deg`);
      el.style.setProperty("--rx", `${-y * 8}deg`);
      el.style.setProperty("--ty", "-4px");
    };
    const onOut = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>(".tilt");
      if (el && !el.contains(e.relatedTarget as Node)) reset(el);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
    };
  }, []);
}

/** True when the browser can run the 3D hero (WebGL, no reduced-motion). */
export function canRender3D() {
  try {
    if (new URLSearchParams(location.search).has("no3d")) return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    if (!new URLSearchParams(location.search).has("force3d")) {
      // same 3D experience on phones and desktop; only very weak devices get fallbacks
      const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } };
      if (nav.connection?.saveData) return false;
      if (nav.connection?.effectiveType && /2g/.test(nav.connection.effectiveType)) return false;
      // Phones/tablets get the static fallback: three.js parse + WebGL was
      // the main source of load jank there. Desktop keeps full 3D.
      if (window.innerWidth < 1024 || !window.matchMedia("(pointer: fine)").matches) return false;
      const lowPower = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 2;
      if (lowPower) return false;
    }
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Loads the 3D scenes in the background so they are ready before you scroll to them. */
export function usePrefetch3D() {
  useEffect(() => {
    if (!canRender3D()) return;
    const timers: number[] = [];
    const run = () => {
      const loaders = [
        () => import("@/components/common/funnel-3d"),
        () => import("@/components/common/globe-scene"),
        () => import("@/components/common/podium-scene"),
      ];
      loaders.forEach((load, i) => timers.push(window.setTimeout(() => void load(), i * 900)));
    };
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number })
      .requestIdleCallback;
    if (ric) ric(run, { timeout: 4000 });
    else timers.push(window.setTimeout(run, 2500));
    return () => timers.forEach(clearTimeout);
  }, []);
}
