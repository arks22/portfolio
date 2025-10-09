import { Navigation } from "@/components/Navigation";
import { ContactSection } from "@/components/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import {
  experienceData,
  projectsData,
} from "@/data/portfolioData";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ExperienceSection items={experienceData} />
      <TechStackSection />
      <ProjectsSection projects={projectsData} />
      <ContactSection />

      <footer className="py-8 px-4 sm:px-6 lg:px-8 bg-gray-100 border-t border-gray-200">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-600">
            © Akira SASAKI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

