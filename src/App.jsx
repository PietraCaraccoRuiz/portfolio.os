import { useEffect, useState } from "react";
import { AllProjects } from "./components/AllProjects.jsx";
import { ClosingCta } from "./components/ClosingCta.jsx";
import { Footer } from "./components/Footer.jsx";
import { Header } from "./components/Header.jsx";
import { Hero } from "./components/Hero.jsx";
import { IntegrationMap } from "./components/IntegrationMap.jsx";
import { Loader } from "./components/Loader.jsx";
import { PreviewModal } from "./components/PreviewModal.jsx";
import { ProjectsPanel } from "./components/ProjectsPanel.jsx";
import { StackBand } from "./components/StackBand.jsx";
import { Testimonial } from "./components/Testimonial.jsx";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("is-loading", isLoading);
  }, [isLoading]);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1650);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <Loader hidden={!isLoading} />
      <div className="ambient-line" aria-hidden="true"></div>
      <Header />
      <main id="top">
        <Hero onOpenPreview={() => setIsPreviewOpen(true)} />
        <IntegrationMap />
        <AllProjects />
        <Testimonial />
        <ProjectsPanel />
        <ClosingCta />
        <StackBand />
      </main>
      <Footer />
      <PreviewModal open={isPreviewOpen} onClose={() => setIsPreviewOpen(false)} />
    </>
  );
}
