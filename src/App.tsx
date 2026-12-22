import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import SponsorshipPage from './pages/SponsorshipPage';
import WorkPage from './pages/WorkPage';
import ResourcesPage from './pages/ResourcesPage';
import AtomPage from './pages/AtomPage';
import ParticleNetworkPage from './pages/ParticleNetworkPage';
import AboutModal from './components/modals/AboutModal';
import TechStackModal from './components/modals/TechStackModal';
import ResumeModal from './components/modals/ResumeModal';
import ProjectDetailModal from './components/modals/ProjectDetailModal';
import BlogPostDetailModal from './components/modals/BlogPostDetailModal';
import { useNavigation } from './hooks/useNavigation';
import { ViewType, Project, BlogPost } from './types';
import nameAudio from './fullname.mp3';

const App = () => {
  const { getInitialView, navigateTo } = useNavigation();
  const [currentView, setCurrentView] = useState<ViewType>(getInitialView());
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  const [isTechStackModalOpen, setIsTechStackModalOpen] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedBlogPost, setSelectedBlogPost] = useState<BlogPost | null>(null);
  const [terminalInput, setTerminalInput] = useState('');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentView(getInitialView());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [getInitialView]);

  const handleNavigate = (view: ViewType) => {
    setCurrentView(view);
    navigateTo(view);
  };

  const playNameAudio = () => {
    new Audio(nameAudio).play();
  };

  const isDarkPage = currentView === 'atom' || currentView === 'visualizer';

  return (
    <div className={isDarkPage ? 'site-shell min-h-screen bg-[#0a0a0a] text-gray-100 font-sans selection:bg-cyan-500 selection:text-white' : 'site-shell editorial-home min-h-screen'}>
      {currentView === 'atom' ? (
        <AtomPage />
      ) : currentView === 'visualizer' ? (
        <ParticleNetworkPage />
      ) : (
        <>
          <div className="relative z-10">
            <Navigation 
              currentView={currentView} 
              onOpenResume={() => setIsResumeModalOpen(true)}
            />
            
            {currentView === 'home' && (
              <HomePage 
                onOpenAboutModal={() => setIsAboutModalOpen(true)}
                onOpenProjectDetail={setSelectedProject}
                onOpenBlogDetail={setSelectedBlogPost}
              />
            )}
            {currentView === 'about' && (
              <AboutPage onNavigate={handleNavigate} />
            )}
            {currentView === 'work' && (
              <WorkPage 
                onOpenProjectDetail={setSelectedProject}
                onOpenBlogDetail={setSelectedBlogPost}
              />
            )}
            {currentView === 'sponsorship' && (
              <SponsorshipPage onNavigate={handleNavigate} />
            )}
            {currentView === 'resources' && (
              <ResourcesPage />
            )}
            
            <Footer />
          </div>
        </>
      )}

      {/* Modals */}
      <AboutModal
        isOpen={isAboutModalOpen}
        onClose={() => setIsAboutModalOpen(false)}
        onOpenTechStack={() => {
          setIsAboutModalOpen(false);
          setIsTechStackModalOpen(true);
        }}
        onPlayNameAudio={playNameAudio}
      />

      <TechStackModal
        isOpen={isTechStackModalOpen}
        onClose={() => {
          setIsTechStackModalOpen(false);
          setIsAboutModalOpen(true);
        }}
        terminalInput={terminalInput}
        setTerminalInput={setTerminalInput}
      />

      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />

      <ProjectDetailModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <BlogPostDetailModal
        post={selectedBlogPost}
        isOpen={!!selectedBlogPost}
        onClose={() => setSelectedBlogPost(null)}
      />
    </div>
  );
};


export default App;