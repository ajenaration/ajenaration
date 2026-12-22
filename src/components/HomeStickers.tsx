import React, { useEffect, useState } from 'react';
import { Bike, Camera, ChefHat, Dumbbell, Gamepad2, Languages, Mic2, Pause, Play, type LucideIcon } from 'lucide-react';

const stickers: { id: string; title: string; story: string; icon: LucideIcon; position: string }[] = [
  {
    id: 'smash-bros',
    title: 'PC/Switch Gamer',
    story: 'Super Smash Bros. Ultimate is my fave, but I also play Marvel Rivals, Valorant, Hex Puzzle Adventure, and The Legend of Zelda: Tears of the Kingdom.',
    icon: Gamepad2,
    position: 'top-left'
  },
  {
    id: 'strength-training',
    title: 'Strength training since 15',
    story: 'My dad enrolled me and I’ve been hooked.',
    icon: Dumbbell,
    position: 'top-right'
  },
  {
    id: 'languages',
    title: '15 dialects',
    story: 'I can probably say a sentence in your language.',
    icon: Languages,
    position: 'middle-left'
  },
  {
    id: 'honey-jerk-salmon',
    title: 'Cheffin’',
    story: 'You’ll love my honey jerk salmon.',
    icon: ChefHat,
    position: 'middle-right'
  },
  {
    id: 'egmond-ride',
    title: 'Fixed gear',
    story: 'I biked 50 km to the closest McDonald’s in Egmond aan Zee.',
    icon: Bike,
    position: 'bottom-left'
  },
  {
    id: 'freestyle',
    title: 'Freestyling',
    story: 'I’ll win a freestyle against you.',
    icon: Mic2,
    position: 'bottom-center'
  },
  {
    id: 'model-campaigns',
    title: 'Moggin’ n Modelling',
    story: 'I’ve campaigned in Asia.',
    icon: Camera,
    position: 'bottom-right'
  }
];

const HomeStickers: React.FC = () => {
  const [openStickerId, setOpenStickerId] = useState<string | null>(null);
  const [hoveredStickerId, setHoveredStickerId] = useState<string | null>(null);
  const [focusedStickerId, setFocusedStickerId] = useState<string | null>(null);
  const [isMotionPaused, setIsMotionPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  const motionPaused = isMotionPaused || prefersReducedMotion;
  const motionLabel = prefersReducedMotion
    ? 'Motion reduced by system preference'
    : isMotionPaused
      ? 'Resume floating icons'
      : 'Pause floating icons';
  const activeStickerId = hoveredStickerId ?? focusedStickerId ?? openStickerId;

  return (
    <div
      className={`home-stickers${motionPaused ? ' is-paused' : ''}`}
      role="group"
      aria-label="Off the clock"
    >
      <button
        type="button"
        className="home-stickers__motion-control"
        onClick={() => setIsMotionPaused((paused) => !paused)}
        aria-label={motionLabel}
        aria-pressed={motionPaused}
        disabled={prefersReducedMotion}
      >
        {motionPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
      </button>

      {stickers.map(({ id, title, story, icon: Icon, position }, index) => {
        const isVisible = activeStickerId === id;
        const storyId = `home-sticker-story-${id}`;

        return (
          <button
            key={id}
            type="button"
            className={`home-sticker home-sticker--${position}${isVisible ? ' is-visible' : ''}`}
            onClick={() => setOpenStickerId(openStickerId === id ? null : id)}
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') setHoveredStickerId(id);
            }}
            onPointerLeave={() => setHoveredStickerId((hoveredId) => hoveredId === id ? null : hoveredId)}
            onFocus={() => setFocusedStickerId(id)}
            onBlur={() => setFocusedStickerId((focusedId) => focusedId === id ? null : focusedId)}
            aria-label={title}
            aria-expanded={isVisible}
            aria-controls={storyId}
            aria-describedby={storyId}
            style={{ animationDelay: `${index * -0.45}s` }}
          >
            <Icon size={20} aria-hidden="true" />
            <span id={storyId} className="home-sticker__story">
              <strong>{title}</strong>
              <span>{story}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default HomeStickers;
