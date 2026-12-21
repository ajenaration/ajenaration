import React from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { useNavigation } from '../hooks/useNavigation';

const ContactCTA: React.FC = () => {
  const { navigateTo } = useNavigation();

  return (
    <section className="contact-cta">
      <div className="contact-cta__panel">
        <p className="contact-cta__eyebrow">Next chapter</p>
        <h2>Let’s make good technology easier to understand.</h2>
        <p>
          I’m looking for a full-time Developer Advocate role and thoughtful partnerships around developer tools and computer setups.
        </p>
        <div className="contact-cta__actions">
          <a href="mailto:collab@ajenaration.com" className="editorial-button editorial-button--light">
            <Mail size={17} aria-hidden="true" /> Start a conversation
          </a>
          <button type="button" onClick={() => navigateTo('sponsorship')} className="contact-cta__link">
            Sponsorships &amp; collaborations <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
