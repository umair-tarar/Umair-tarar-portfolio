import "./global.css";

import { Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
const Sonner = lazy(() => import("@/components/ui/sonner").then((m) => ({ default: m.Toaster })));
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import { HashScroll } from "@/components/common/hash-scroll";
import PageTransition from "@/components/common/page-transition";

// Resume / 404 load on demand so the homepage bundle stays light.
const Resume = lazy(() => import("./pages/Resume"));
const NotFound = lazy(() => import("./pages/NotFound"));

const App = () => (
  <BrowserRouter>
    <HashScroll />
    <PageTransition>
      {(location) => (
        <Suspense fallback={null}>
          <Routes location={location}>
            <Route path="/" element={<Index />} />
            <Route path="/resume" element={<Resume />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      )}
    </PageTransition>
    <Suspense fallback={null}><Sonner /></Suspense>
  </BrowserRouter>
);

createRoot(document.getElementById("root")!).render(<App />);
