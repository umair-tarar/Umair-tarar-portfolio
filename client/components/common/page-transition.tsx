import { ReactNode } from "react";
import { useLocation } from "react-router-dom";

/**
 * Fades between pages with plain CSS (no animation library in the main
 * bundle). Opacity only: a transform here would break the fixed-position
 * buttons and bars inside the pages.
 */
export default function PageTransition({ children }: { children: (location: ReturnType<typeof useLocation>) => ReactNode }) {
  const location = useLocation();
  return (
    <div key={location.pathname} style={{ animation: "hero-in 0.3s ease-in-out" }}>
      {children(location)}
    </div>
  );
}
