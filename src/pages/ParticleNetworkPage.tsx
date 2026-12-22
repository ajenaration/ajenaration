import React, { useEffect, useState } from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import ParticleNetwork from '../visualizers/particle-network/ParticleNetwork';
import PortfolioDevicePreview from '../components/PortfolioDevicePreview';
import { useNavigation } from '../hooks/useNavigation';

const sourceUrl = 'https://github.com/ajenaration/ajenaration/tree/main/src/visualizers/particle-network';
const portfolioRepoUrl = 'https://github.com/ajenaration/blue-portfolio';
const videoUrl = '/videos/previous-portfolio-walkthrough.mp4';
const posterUrl = '/images/previous-portfolio-poster.jpg';
const phoneVideoUrl = '/videos/previous-portfolio-mobile.mp4';
const phonePosterUrl = '/images/previous-portfolio-mobile-poster.jpg';

const ParticleNetworkPage: React.FC = () => {
  const { navigateTo } = useNavigation();
  const [isPaused, setIsPaused] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Previous Portfolio Walkthrough | Ayana Nithey';
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      setIsPaused(event.matches);
    };

    motionPreference.addEventListener('change', handleMotionPreferenceChange);
    return () => {
      motionPreference.removeEventListener('change', handleMotionPreferenceChange);
      document.title = previousTitle;
    };
  }, []);

  return (
    <main className="particle-visualizer-page">
      <div className="particle-visualizer-page__scene">
        <ParticleNetwork
          className="particle-visualizer-page__canvas"
          color="#71e2e8"
          particleCount={76}
          connectionDistance={128}
          paused={isPaused}
        />
        <div className="particle-visualizer-page__shade" aria-hidden="true" />
      </div>

      <header className="particle-visualizer-page__header">
        <button type="button" onClick={() => navigateTo('home')} className="particle-visualizer-page__brand">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>ajenaration</span>
        </button>
        <button type="button" onClick={() => navigateTo('work')} className="particle-visualizer-page__back">
          Back to selected work
        </button>
      </header>

      <section className="particle-visualizer-page__hero" aria-labelledby="particle-visualizer-title">
        <p className="particle-visualizer-page__eyebrow">Portfolio walkthrough / creative code</p>
        <h1 id="particle-visualizer-title">My previous portfolio,<br />in motion.</h1>
        <p className="particle-visualizer-page__intro">
          A guided look at the portfolio that inspired my reusable particle-network visualizer, shown
          as a walkthrough on both a laptop and a phone.
        </p>
        <PortfolioDevicePreview
          videoUrl={videoUrl}
          phoneVideoUrl={phoneVideoUrl}
          poster={posterUrl}
          phonePoster={phonePosterUrl}
          className="portfolio-device-preview--showcase"
        />
        <div className="particle-visualizer-page__actions">
          <a
            className="particle-visualizer-page__button particle-visualizer-page__button--secondary"
            href={portfolioRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View the previous portfolio repo <ExternalLink size={16} aria-hidden="true" />
          </a>
          <a
            className="particle-visualizer-page__button particle-visualizer-page__button--secondary"
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View the reusable visualizer source <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>
        <p className="particle-visualizer-page__note">
          Desktop + mobile walkthrough <span aria-hidden="true">/</span> Muted loops
          <span aria-hidden="true">/</span> Reduced-motion friendly
        </p>
      </section>

      <section className="particle-visualizer-page__details" aria-label="About the visualizer">
        <div>
          <p className="particle-visualizer-page__eyebrow">The original experience</p>
          <h2>One portfolio, from desktop to phone.</h2>
        </div>
        <p>
          The original experience paired a bold developer-advocate hero with a terminal-style About,
          project and blog views, a drag-to-explore carousel, and an in-page résumé viewer. These
          previews use the desktop and updated mobile recordings you shared; the reusable particle-network
          component is separately available under the MIT License.
        </p>
      </section>
    </main>
  );
};

export default ParticleNetworkPage;
