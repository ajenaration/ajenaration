import React from 'react';
import { ArrowLeft, ArrowUpRight, Mail, Volume2 } from 'lucide-react';
import { fullTechStack } from '../data/techStack';
import nameAudio from '../fullname.mp3';

interface AboutPageProps {
  onNavigate: (view: 'home') => void;
}

const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const playNameAudio = () => {
    new Audio(nameAudio).play();
  };

  return (
    <main className="about-page">
      <div className="about-page__inner">
        <div className="about-page__topline">
          <p className="editorial-eyebrow">A little about me</p>
          <button type="button" onClick={() => onNavigate('home')} className="editorial-back-link">
            <ArrowLeft size={16} aria-hidden="true" /> Back home
          </button>
        </div>

        <section className="about-page__intro">
          <h1>I’m ajena.</h1>
          <p className="about-page__pronunciation">
            <span>Backend engineer and developer advocate, based at the intersection of hardware and software.</span>
            <button type="button" onClick={playNameAudio} aria-label="Hear how to pronounce ajena">
              <Volume2 size={17} aria-hidden="true" />
            </button>
          </p>
          <p className="about-page__copy">
            My work focuses on making complex technology accessible through storytelling and interactive media. I care about building meaningful connections and helping developer communities learn by doing.
          </p>
        </section>

        <section className="about-page__tech" aria-labelledby="about-tech-heading">
          <div className="about-page__section-heading">
            <p className="editorial-eyebrow">Tools of the trade</p>
            <h2 id="about-tech-heading">Technology I work with</h2>
          </div>
          <div className="about-page__tech-grid">
            {Object.entries(fullTechStack).map(([category, skills]) => (
              <div key={category} className="about-page__tech-group">
                <h3>{category}</h3>
                <div className="about-page__tech-list">
                  {skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="about-page__partnerships">
          <div>
            <p className="editorial-eyebrow">For teams &amp; brands</p>
            <h2>Developer advocacy, technical stories, and thoughtful partnerships.</h2>
            <p>
              I’m interested in full-time Developer Advocate roles and collaborations with developer-tool and computer-hardware brands. I create practical technical content that helps people understand what they’re building with and what they’re building on.
            </p>
          </div>
          <div className="about-page__actions">
            <a
              href="mailto:collab@ajenaration.com?subject=Media%20Kit%20Request&body=Hi%20Ayana%2C%0A%0AI%27d%20like%20to%20request%20your%20media%20kit!%0A%0AThank%20you%2C"
              className="editorial-button editorial-button--primary"
            >
              Request media kit <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href="mailto:collab@ajenaration.com" className="editorial-button editorial-button--text">
              <Mail size={16} aria-hidden="true" /> Email me
            </a>
          </div>
        </section>
      </div>
    </main>
  );
};

export default AboutPage;
