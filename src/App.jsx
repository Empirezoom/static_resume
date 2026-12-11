import { useEffect } from "react";
import PreloaderChrome from "./components/PreloaderChrome";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import SocialFeedsSection from "./components/SocialFeedsSection";
import MobileAppsSection from "./components/MobileAppsSection";
import ProductionDemoSection from "./components/ProductionDemoSection";
import EmpireSwitchSection from "./components/EmpireSwitchSection";
import ProjectsSection from "./components/ProjectsSection";
import ArchitectureDepthSection from "./components/ArchitectureDepthSection";
import ServicesSection from "./components/ServicesSection";
import EngineeringLabsSection from "./components/EngineeringLabsSection";
import EstimatorSection from "./components/EstimatorSection";
import ExperienceSection from "./components/ExperienceSection";
import CredentialsSection from "./components/CredentialsSection";
import ReviewsAndFaqSection from "./components/ReviewsAndFaqSection";
import ContactSection from "./components/ContactSection";
import FooterAndDock from "./components/FooterAndDock";
import Modals from "./components/Modals";
import { bootPortfolio } from "./engine/bootPortfolio";

export default function App() {
  useEffect(() => {
    return bootPortfolio();
  }, []);

  return (
    <>
      <PreloaderChrome />
      <Navbar />
      <HeroSection />
      <SocialFeedsSection />
      <MobileAppsSection />
      <ProductionDemoSection />
      <EmpireSwitchSection />
      <ProjectsSection />
      <ArchitectureDepthSection />
      <ServicesSection />
      <EngineeringLabsSection />
      <EstimatorSection />
      <ExperienceSection />
      <CredentialsSection />
      <ReviewsAndFaqSection />
      <ContactSection />
      <FooterAndDock />
      <Modals />
    </>
  );
}
