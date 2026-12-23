import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import ProjectCaseStudies from '@/components/ProjectCaseStudies';
import ExperienceSection from '@/components/ExperienceSection';
import ServicesSection from '@/components/ServicesSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ResumeSection from '@/components/ResumeSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#F7F6F0] text-[#242B27] flex flex-col relative selection:bg-[#174C3C]/15 selection:text-[#174C3C]">
      {/* Header Navigation */}
      <Navbar />

      {/* Main Editorial Sections */}
      <div className="flex-1 flex flex-col">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectCaseStudies />
        <ExperienceSection />
        <ServicesSection />
        <TestimonialsSection />
        <ResumeSection />
        <ContactSection />
      </div>

      {/* Editorial Footer */}
      <Footer />
    </main>
  );
}
