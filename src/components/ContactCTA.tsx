import React, { useState } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { useNavigation } from '../hooks/useNavigation';
import { InquiryType, inquiryEmailDrafts } from '../data/emailDrafts';

const ContactCTA: React.FC = () => {
  const { navigateTo } = useNavigation();
  const [inquiryType, setInquiryType] = useState<InquiryType>('partnership');

  return (
    <section className="contact-cta">
      <div className="contact-cta__panel">
        <p className="contact-cta__eyebrow">Next chapter</p>
        <h2>Let’s make good technology easier to understand.</h2>
        <p>
          I’m looking for a full-time Developer Advocate role and thoughtful partnerships around developer tools and computer setups.
        </p>
        <div className="contact-cta__email-start">
          <label htmlFor="contact-inquiry-type">What would you like to discuss?</label>
          <select
            id="contact-inquiry-type"
            value={inquiryType}
            onChange={(event) => setInquiryType(event.target.value as InquiryType)}
          >
            <option value="partnership">A brand or sponsorship partnership</option>
            <option value="opportunity">A Developer Advocate or Backend role</option>
            <option value="other">Something else</option>
          </select>
          <a href={inquiryEmailDrafts[inquiryType]} className="editorial-button editorial-button--light">
            <Mail size={17} aria-hidden="true" /> Draft an email
          </a>
          <p>Opens a draft in your email app. Review it and send when you’re ready.</p>
        </div>
        <div className="contact-cta__actions">
          <button type="button" onClick={() => navigateTo('sponsorship')} className="contact-cta__link">
            Sponsorships &amp; collaborations <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
