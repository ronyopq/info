import { ThemeProvider } from "@/theme/ThemeProvider";
import { SiteConfigProvider, useSiteConfig } from "@/config/SiteConfigProvider";
import { PortfolioProvider } from "@/content/PortfolioProvider";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import RecruiterSnapshot from "@/components/RecruiterSnapshot";
import CaseStudies from "@/components/CaseStudies";
import WorkGallery from "@/components/WorkGallery";
import SocialProof from "@/components/SocialProof";
import Features from "@/components/Features";
import Showcase from "@/components/Showcase";
import Benefits from "@/components/Benefits";
import Approach from "@/components/Approach";
import Toolbox from "@/components/Toolbox";
import Education from "@/components/Education";
import Faq from "@/components/FAQ";
import Cta from "@/components/CTA";
import Footer from "@/components/Footer";
import AmbientBackdrop from "@/components/AmbientBackdrop";
import BackToTop from "@/components/BackToTop";
import PullCord from "@/components/PullCord";
import CommandPalette from "@/components/CommandPalette";
import Toaster from "@/components/Toaster";
import Insights from "@/components/Insights";

function Divider() {
  return <div aria-hidden className="mx-auto h-px w-full max-w-7xl bg-zinc-200" />;
}

function PortfolioShell() {
  const { config } = useSiteConfig();
  const show = (section: string) => config.visibility[section] !== false;

  return (
    <PortfolioProvider>
        <div className="relative min-h-screen overflow-x-clip font-sans text-zinc-600">
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <AmbientBackdrop />
          <Navbar />
          {config.features.pullCord && <PullCord />}
          <main id="main" className="relative z-10">
            <Hero />
            <RecruiterSnapshot />
            {show("impact") && <SocialProof />}
            {show("expertise") && <Features />}
            <Divider />
            {show("programmes") && <Showcase />}
            <Divider />
            {show("caseStudies") && <CaseStudies />}
            <Divider />
            {show("selectedWork") && <WorkGallery />}
            <Divider />
            {show("insights") && config.features.insights && <Insights />}
            <Divider />
            {show("experience") && <Benefits />}
            {show("approach") && <Approach />}
            {show("tools") && <Toolbox />}
            <Divider />
            {show("education") && <Education />}
            <Divider />
            {show("faqs") && <Faq />}
            {show("contact") && config.features.publicContact && <Cta />}
          </main>
          <Footer />
          {config.features.backToTop && <BackToTop />}
          {config.features.commandPalette && <CommandPalette />}
          <Toaster />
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
