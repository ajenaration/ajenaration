import React, { useEffect, useState } from 'react';

interface PortfolioDevicePreviewProps {
  videoUrl: string;
  phoneVideoUrl?: string;
  poster: string;
  phonePoster?: string;
  className?: string;
}

const PortfolioDevicePreview: React.FC<PortfolioDevicePreviewProps> = ({
  videoUrl,
  phoneVideoUrl,
  poster,
  phonePoster,
  className = '',
}) => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    motionPreference.addEventListener('change', handleMotionPreferenceChange);
    return () => motionPreference.removeEventListener('change', handleMotionPreferenceChange);
  }, []);

  const renderScreen = (device: 'laptop' | 'phone') => {
    const isPhone = device === 'phone';
    const screenVideo = isPhone ? phoneVideoUrl ?? videoUrl : videoUrl;
    const screenPoster = isPhone ? phonePoster ?? poster : poster;
    const screenClass = isPhone && phoneVideoUrl
      ? ' portfolio-device-preview__screen-content--phone-with-video'
      : '';

    return (
      <div className={`portfolio-device-preview__screen-content portfolio-device-preview__screen-content--${device}${screenClass}`}>
        {prefersReducedMotion ? (
          <img src={screenPoster} alt="" />
        ) : (
          <video
            src={screenVideo}
            poster={screenPoster}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          />
        )}
      </div>
    );
  };

  return (
    <div
      className={`portfolio-device-preview ${phoneVideoUrl ? 'portfolio-device-preview--mobile-walkthrough' : ''} ${className}`.trim()}
      aria-hidden="true"
    >
      <div className="portfolio-device-preview__laptop">
        <div className="portfolio-device-preview__laptop-screen">
          {renderScreen('laptop')}
        </div>
        <div className="portfolio-device-preview__laptop-base" />
      </div>
      <div className="portfolio-device-preview__phone">
        <div className="portfolio-device-preview__phone-camera" />
        {renderScreen('phone')}
      </div>
    </div>
  );
};

export default PortfolioDevicePreview;
