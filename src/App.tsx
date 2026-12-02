import { ThemeProvider } from "@/theme/ThemeProvider";
import { PortfolioProvider } from "@/content/PortfolioProvider";
import { SiteConfigProvider } from "@/config/SiteConfigProvider";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Benefits from "@/components/Benefits";
import CaseStudies from "@/components/CaseStudies";
import Cta from "@/components/CTA";
import Footer from "@/components/Footer";
import AmbientBackdrop from "@/components/AmbientBackdrop";

function PortfolioShell() {
  return (
    <PortfolioProvider>
      <div className="relative min-h-screen overflow-x-clip font-sans text-zinc-600">
        <a href="#main" className="skip-link">Skip to content</a>
        <AmbientBackdrop />
        <Navbar />
        <main id="main" className="relative z-10">
          <Hero />
          <About />
          <Benefits />
          <CaseStudies />
          <Cta />
        </main>
        <Footer />
      </div>
    </PortfolioProvider>
  );
}

export default function App() {
  return (
    <SiteConfigProvider>
      <ThemeProvider>
        <PortfolioShell />
      </ThemeProvider>
    </SiteConfigProvider>
  );
}
