import React, { useState, useEffect } from 'react';
import { useNavigation } from '../hooks/useNavigation';
import { WaveIcon } from './ui/CustomIcons';
import { ViewType } from '../types';
import { Menu, X } from 'lucide-react';

interface NavigationProps {
  currentView: ViewType;
  onOpenResume: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, onOpenResume }) => {
  const { navigateTo, scrollToSection } = useNavigation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsMobileMenuOpen(false);
    };

    if (isMobileMenuOpen) {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [isMobileMenuOpen]);

  const handleMenuClick = (callback: () => void) => {
    callback();
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="/" onClick={(e) => { e.preventDefault(); navigateTo('home'); }} className="flex items-center gap-2 font-bold text-xl tracking-tighter">
          <WaveIcon size={28} className="text-cyan-400" />
          <span className="font-accent font-normal text-2xl">ajenaration</span>
        </a>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          <button onClick={() => navigateTo('home')} className={`hover:text-cyan-400 transition-colors ${currentView === 'home' ? 'text-cyan-400' : ''}`}>Home</button>
          <button onClick={() => navigateTo('about')} className={`hover:text-cyan-400 transition-colors ${currentView === 'about' ? 'text-cyan-400' : ''}`}>About</button>
          <button onClick={() => navigateTo('work')} className={`hover:text-cyan-400 transition-colors ${currentView === 'work' ? 'text-cyan-400' : ''}`}>Work</button>
          <button onClick={() => navigateTo('sponsorship')} className={`hover:text-cyan-400 transition-colors ${currentView === 'sponsorship' ? 'text-cyan-400' : ''}`}>Sponsorship</button>
          <button 
            onClick={onOpenResume}
            className="bg-white text-black px-4 py-2 rounded-full hover:bg-cyan-400 transition-all duration-300"
          >
            Hire Me
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-gray-400 hover:text-cyan-400 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div id="mobile-navigation" className="md:hidden bg-[#0a0a0a]/95 border-t border-white/10">
          <div className="px-6 py-4 space-y-4 flex flex-col">
            <button 
              onClick={() => handleMenuClick(() => navigateTo('home'))} 
              className={`text-left py-2 transition-colors ${currentView === 'home' ? 'text-cyan-400' : 'text-gray-400 hover:text-cyan-400'}`}
            >
              Home
            </button>
            <button 
              onClick={() => handleMenuClick(() => navigateTo('about'))} 
              className={`text-left py-2 transition-colors ${currentView === 'about' ? 'text-cyan-400' : 'text-gray-400 hover:text-cyan-400'}`}
            >
              About
            </button>
            <button 
              onClick={() => handleMenuClick(() => navigateTo('work'))} 
              className={`text-left py-2 transition-colors ${currentView === 'work' ? 'text-cyan-400' : 'text-gray-400 hover:text-cyan-400'}`}
            >
              Work
            </button>
            <button 
              onClick={() => handleMenuClick(() => navigateTo('sponsorship'))} 
              className={`text-left py-2 transition-colors ${currentView === 'sponsorship' ? 'text-cyan-400' : 'text-gray-400 hover:text-cyan-400'}`}
            >
              Sponsorship
            </button>
            <button 
              onClick={() => { handleMenuClick(onOpenResume); }}
              className="bg-white text-black px-4 py-2 rounded-full hover:bg-cyan-400 transition-all duration-300 font-medium w-full"
            >
              Hire Me
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;