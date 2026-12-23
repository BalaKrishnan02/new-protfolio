import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { fastScrollToSection } from './utils/scroll';
import { resolveAvailableResumeUrl } from './utils/resume';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { HeroSection } from './components/HeroSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectCoverflow } from './components/ProjectCoverflow';
import { ProjectModal } from './components/ProjectModal';
import { GitHubSection } from './components/GitHubSection';
import { TimelineSection } from './components/TimelineSection';
import { AchievementsSection } from './components/AchievementsSection';
import { CertificateModal } from './components/CertificateModal';
import { ContactSection } from './components/ContactSection';
import { ResumeModal } from './components/ResumeModal';
import { BackToTop } from './components/BackToTop';
import { Footer } from './components/Footer';

const SECTION_IDS = [
  'hero',
  'skills',
  'projects',
  'github',
  'experience',
  'achievements',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  // Active section scroll spy
  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -50% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleDownloadResume = useCallback(async () => {
    const resumeUrl = await resolveAvailableResumeUrl();
    if (resumeUrl) {
      const anchor = document.createElement('a');
      anchor.href = resumeUrl;
      anchor.download = 'Balakrishnan_S_Resume.pdf';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      return;
    }
    setResumeOpen(true);
  }, []);

  const handleScrollToProjects = useCallback(() => {
    fastScrollToSection('projects', 72);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-obsidian text-zinc-100 relative selection:bg-lime-neon selection:text-obsidian">
        <CustomCursor />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-lime-neon focus:text-obsidian focus:font-mono focus:text-xs focus:font-bold"
        >
          Skip to content
        </a>

        <Navbar
          activeSection={activeSection}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main id="main-content">
          <HeroSection
            onOpenResume={() => setResumeOpen(true)}
            onDownloadResume={handleDownloadResume}
            onScrollToProjects={handleScrollToProjects}
          />

          <SkillsSection />

          <ProjectCoverflow onSelectProject={setSelectedProject} />

          <GitHubSection />

          <TimelineSection />

          <AchievementsSection onOpenCertificate={setSelectedCertificate} />

          <ContactSection />
        </main>

        <Footer onOpenResume={() => setResumeOpen(true)} />

        <BackToTop />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <CertificateModal
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
        />

        <ResumeModal
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
