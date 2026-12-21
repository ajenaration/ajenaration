import React from 'react';
import { ArrowLeft, ArrowUpRight, Mail } from 'lucide-react';
import { sponsors } from '../data/socialLinks';
import { contentStats } from '../data/contentStats';
import { inquiryEmailDrafts } from '../data/emailDrafts';
import { ContentStat } from '../types';

interface SponsorshipPageProps {
  onNavigate: (view: 'home') => void;
}

const SponsorshipPage: React.FC<SponsorshipPageProps> = ({ onNavigate }) => (
  <main className="sponsorship-page">
    <section className="sponsorship-page__hero">
      <div className="sponsorship-page__hero-inner">
        <div className="sponsorship-page__hero-top">
          <p className="editorial-eyebrow">Partnerships</p>
          <button type="button" onClick={() => onNavigate('home')} className="editorial-back-link">
            <ArrowLeft size={16} aria-hidden="true" /> Back home
          </button>
        </div>
        <h1>Good tools deserve good stories.</h1>
        <p>
          I’m interested in partnerships with developer-tool and computer-hardware brands. My focus is hands-on technical content that helps people understand what they’re building with and what they’re building on.
        </p>
        <a href={inquiryEmailDrafts.partnership} className="editorial-button editorial-button--primary">
          <Mail size={16} aria-hidden="true" /> Start a conversation
        </a>
      </div>
    </section>

    <section className="sponsorship-page__partners" aria-label="Previous partners">
      <div className="sponsorship-page__partners-inner">
        <p className="editorial-eyebrow">Past collaborators</p>
        <div className="sponsorship-page__partner-list">
          {sponsors.map((sponsor) => <span key={sponsor}>{sponsor}</span>)}
        </div>
      </div>
    </section>

    <section className="sponsorship-page__content">
      <div className="sponsorship-page__section-heading">
        <div>
          <p className="editorial-eyebrow">Selected campaigns</p>
          <h2>Content showcase</h2>
        </div>
        <p>Technical explainers, product stories, and behind-the-scenes moments.</p>
      </div>

      <div className="sponsorship-page__grid">
        {contentStats.map((stat: ContentStat) => (
          <a key={stat.title} href={stat.url} target="_blank" rel="noopener noreferrer" className="sponsorship-content-card">
            <div className="sponsorship-content-card__image">
              <img src={stat.image} alt={stat.title} />
              <span className="sponsorship-content-card__play" aria-hidden="true">{stat.icon}</span>
            </div>
            <div className="sponsorship-content-card__meta">
              <span>{stat.platform}</span>
              <span>{stat.views} views</span>
            </div>
            <h3>{stat.title}<ArrowUpRight size={16} aria-hidden="true" /></h3>
          </a>
        ))}
      </div>
    </section>

    <section className="sponsorship-page__cta">
      <div className="sponsorship-page__cta-inner">
        <p className="editorial-eyebrow">Hardware, software, community</p>
        <h2>Have a setup or a story in mind?</h2>
        <p>
          I’m open to sponsorships involving computer setups, hardware, and developer tools. Tell me what you’re making and who you want to reach.
        </p>
        <a href={inquiryEmailDrafts.partnership} className="editorial-button editorial-button--light">
          Pitch a partnership <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <p className="sponsorship-page__email-note">Opens an email draft with a few prompts to help start the conversation.</p>
      </div>
    </section>
  </main>
);

export default SponsorshipPage;
