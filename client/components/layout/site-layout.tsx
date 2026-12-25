import { ReactNode } from "react";
import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";
import SiteEffects from "@/components/common/site-effects";

interface SiteLayoutProps {
  children: ReactNode;
}

export const SiteLayout = ({ children }: SiteLayoutProps) => {
  return (
    <div className="relative flex min-h-screen flex-col bg-background text-foreground">
      <div className="site-bg-glow" aria-hidden="true" />
      <SiteEffects />
      <SiteHeader />
      <main className="flex-1 pb-20 md:pb-0">{children}</main>
      <SiteFooter />
    </div>
  );
};

export default SiteLayout;
