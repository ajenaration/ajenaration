import React from 'react';
import { ArrowDownRight, ArrowUpRight, Download, Github, Instagram, Linkedin, MapPin, Twitter, Youtube } from 'lucide-react';
import { TiktokIcon, BlueskyIcon } from './ui/CustomIcons';
import { socialLinks } from '../data/socialLinks';
import HomeStickers from './HomeStickers';

interface HeroProps {
  onOpenAboutModal: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenAboutModal }) => (
  <section id="home" className="home-hero">
    <div className="home-hero__inner">
      <div className="home-hero__copy">
        <button type="button" onClick={onOpenAboutModal} className="home-hero__availability">
          <span className="home-hero__availability-dot" aria-hidden="true" />
          <span>Available for Developer Advocate and Backend roles</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </button>

        <p className="home-hero__name">Ayana “ajena” Nithey</p>
        <p className="home-hero__eyebrow">Backend engineer <span aria-hidden="true">/</span> Developer advocate</p>
        <h1 className="home-hero__title">
          I build backend systems and help developers get the most out of them.
        </h1>
        <p className="home-hero__description">
          Engineering, practical education, and technical storytelling. Grounded in the work and the people behind it.
        </p>

        <div className="home-hero__actions">
          <a href="#work" className="editorial-button editorial-button--primary">
            Explore my work <ArrowDownRight size={17} aria-hidden="true" />
          </a>
          <a href="/ayana-n-resume.pdf" download className="editorial-button editorial-button--text">
            Download résumé <Download size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="home-hero__socials" aria-label="Social profiles">
          <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter"><Twitter size={18} /></a>
          <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={18} /></a>
          <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Youtube size={18} /></a>
          <a href={socialLinks.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok"><TiktokIcon size={18} /></a>
          <a href={socialLinks.bluesky} target="_blank" rel="noopener noreferrer" aria-label="Bluesky"><BlueskyIcon size={18} /></a>
        </div>
      </div>

      <figure className="home-hero__portrait">
        <img src="/images/ayana-hero.png" alt="Portrait of Ayana with a white cutout outline" />
        <HomeStickers />
        <figcaption>
          <span><MapPin size={14} aria-hidden="true" /> Toronto &amp; New York</span>
        </figcaption>
      </figure>
    </div>
  </section>
);

export default Hero;
