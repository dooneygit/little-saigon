import type { ReactNode } from "react";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import MobileActionBar from "./MobileActionBar";

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      <main id="top" className="animate-[fadeIn_0.6s_ease-out_forwards]">
        {children}
      </main>
      <SiteFooter />
      <MobileActionBar />
    </div>
  );
}
