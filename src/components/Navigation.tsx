import React, { useState, useEffect } from 'react';
import { useNavigation } from '../hooks/useNavigation';
import { SirenEyeIcon } from './ui/CustomIcons';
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
    <nav className="site-nav site-nav--editorial">
      <div className="site-nav__inner">
        <a href="/" onClick={(e) => { e.preventDefault(); navigateTo('home'); }} className="site-nav__brand">
          <SirenEyeIcon size={27} className="site-nav__mark" />
          <span>ajenaration</span>
        </a>
        
        {/* Desktop Menu */}
        <div className="site-nav__links">
          <button onClick={() => navigateTo('home')} className={`site-nav__link ${currentView === 'home' ? 'is-active' : ''}`}>Home</button>
          <button onClick={() => navigateTo('about')} className={`site-nav__link ${currentView === 'about' ? 'is-active' : ''}`}>About</button>
          <button onClick={() => navigateTo('work')} className={`site-nav__link ${currentView === 'work' ? 'is-active' : ''}`}>Work</button>
          <button onClick={() => navigateTo('resources')} className={`site-nav__link ${currentView === 'resources' ? 'is-active' : ''}`}>Resources</button>
          <button onClick={() => navigateTo('sponsorship')} className={`site-nav__link ${currentView === 'sponsorship' ? 'is-active' : ''}`}>Sponsorship</button>
          <button 
            onClick={onOpenResume}
            className="site-nav__hire"
          >
            Hire Me
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="site-nav__menu-toggle"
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
        <div id="mobile-navigation" className="site-nav__mobile">
          <div className="site-nav__mobile-inner">
            <button 
              onClick={() => handleMenuClick(() => navigateTo('home'))} 
              className={`site-nav__mobile-link ${currentView === 'home' ? 'is-active' : ''}`}
            >
              Home
            </button>
            <button
              onClick={() => handleMenuClick(() => navigateTo('about'))}
              className={`site-nav__mobile-link ${currentView === 'about' ? 'is-active' : ''}`}
            >
              About
            </button>
            <button
              onClick={() => handleMenuClick(() => navigateTo('work'))}
              className={`site-nav__mobile-link ${currentView === 'work' ? 'is-active' : ''}`}
            >
              Work
            </button>
            <button
              onClick={() => handleMenuClick(() => navigateTo('resources'))}
              className={`site-nav__mobile-link ${currentView === 'resources' ? 'is-active' : ''}`}
            >
              Resources
            </button>
            <button
              onClick={() => handleMenuClick(() => navigateTo('sponsorship'))}
              className={`site-nav__mobile-link ${currentView === 'sponsorship' ? 'is-active' : ''}`}
            >
              Sponsorship
            </button>
            <button 
              onClick={() => { handleMenuClick(onOpenResume); }}
              className="site-nav__hire site-nav__hire--mobile"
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