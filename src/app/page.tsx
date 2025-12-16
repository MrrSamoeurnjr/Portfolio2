import Header from './components/Header';
import WorkSection from './components/WorkSection';
import RookieUPSection from './components/RookieUPSection';
import ResumeSection from './components/ResumeSection';
import ProjectModal from './components/ProjectModel';
import ContactSection from './components/ContactSection';
import HeroSection from './components/HeroSection';

export default function Home() {
  return (
    <main className="bg-gray-50 min-h-screen">
      <Header />
      <HeroSection />
      <WorkSection />
      <RookieUPSection />
      <ResumeSection />
      <ContactSection />
      <ProjectModal />
      <footer className="bg-gray-900 text-white py-8 text-center">
        <p>© 2025 Your Name. All rights reserved.</p>
      </footer>
    </main>
  );
}