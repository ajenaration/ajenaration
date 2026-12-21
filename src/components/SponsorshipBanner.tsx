import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { sponsors } from '../data/socialLinks';
import { useNavigation } from '../hooks/useNavigation';

const SponsorshipBanner = () => {
  const { navigateTo } = useNavigation();

  return (
    <section id="sponsorship" className="partner-strip">
      <div className="partner-strip__inner">
        <div className="partner-strip__intro">
          <p className="partner-strip__eyebrow">Past collaborators</p>
          <p className="partner-strip__copy">Technical stories, hardware, and developer tools.</p>
          <button type="button" onClick={() => navigateTo('sponsorship')} className="partner-strip__link">
            Partnership details <ArrowUpRight size={15} aria-hidden="true" />
          </button>
        </div>
        <div className="partner-strip__marquee marquee-mask" aria-label={`Previous partners: ${sponsors.join(', ')}`}>
          <div className="partner-strip__track animate-scroll" aria-hidden="true">
            {[...sponsors, ...sponsors].map((sponsor, index) => (
              <span key={`${sponsor}-${index}`}>{sponsor}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SponsorshipBanner;
