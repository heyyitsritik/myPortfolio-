
'use client';

import { useEffect, useState } from 'react';

type Companion = {
  name: string;
  src: string;
  lines: string[];
};

const companions: Record<string, Companion[]> = {
  'grand-line': [
    {
      name: 'Zoro',
      src: '/characters/zoro.png',
      lines: [
        'Charting the next idea…',
        'Looking for the right repo.',
        'A little lost. Still shipping.',
        'Training for the next deployment.',
      ],
    },
  ],

  shinobi: [
    {
      name: 'Naruto',
      src: '/characters/naruto.png',
      lines: [
        'Believe in the build!',
        'Training the model.',
        'Mission: production.',
        'Never give up on the deployment!',
      ],
    },
    {
      name: 'Sasuke',
      src: '/characters/sasuke.png',
      lines: [
        'Observe. Build. Improve.',
        'Analyzing the architecture.',
        'Focus on the objective.',
        'There is always a better solution.',
      ],
    },
  ],

  hunter: [
    {
      name: 'Killua',
      src: '/characters/killua.png',
      lines: [
        'Found a faster path.',
        'Exploring the codebase.',
        'Electric ideas incoming.',
        'Performance is everything.',
      ],
    },
    {
      name: 'Gon',
      src: '/characters/gon.png',
      lines: [
        'Curiosity found something!',
        'Let’s explore this section.',
        'Ready for the next challenge.',
        'This looks interesting!',
      ],
    },
  ],
};

const sections: Record<string, string> = {
  hero: 'READY',
  about: 'GETTING TO KNOW YOU',
  stack: 'TOOLS & SKILLS',
  projects: 'BUILDING',
  experience: 'ON THE JOURNEY',
  recognition: 'MILESTONE',
  activity: 'STAYING ACTIVE',
  contact: 'SAY HELLO',
};

export default function CharacterStage() {
  const [world, setWorld] = useState('atelier');
  const [section, setSection] = useState('hero');
  const [hidden, setHidden] = useState(false);
  const [message, setMessage] = useState(0);
  const [featured, setFeatured] = useState(0);

  // Keep the component synchronised with the Header world selector.
  useEffect(() => {
    const syncWorld = () => {
      setWorld(
        document.documentElement.dataset.world || 'atelier'
      );
    };

    // Read the current world immediately on mount.
    syncWorld();

    const worldObserver = new MutationObserver(syncWorld);

    worldObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-world'],
    });

    return () => worldObserver.disconnect();
  }, []);

  // Detect the active portfolio section.
  useEffect(() => {
    const ids = [
      'top',
      'about',
      'stack',
      'projects',
      'experience',
      'recognition',
      'activity',
      'contact',
    ];

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          )[0];

        if (!visible) return;

        const nextSection =
          visible.target.id === 'top'
            ? 'hero'
            : visible.target.id;

        setSection((previous) => {
          if (previous === nextSection) return previous;
          return nextSection;
        });

        setMessage((previous) => previous + 1);
      },
      {
        threshold: [0.2, 0.45, 0.7],
      }
    );

    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) sectionObserver.observe(element);
    });

    return () => sectionObserver.disconnect();
  }, []);

  const cast = companions[world];

  // Rotate the featured character, while keeping the full cast visible.
  useEffect(() => {
    setFeatured(0);

    if (!cast || cast.length < 2) return;

    const interval = window.setInterval(() => {
      setFeatured((previous) => (previous + 1) % cast.length);
    }, 4000);

    return () => window.clearInterval(interval);
  }, [world]);

  // Atelier and hidden mode have no visible characters.
  if (!cast || hidden) return null;

  const activeCharacter = cast[featured % cast.length];

  const copy =
    activeCharacter.lines[
      message % activeCharacter.lines.length
    ];

  return (
    <aside
      className={`character-stage character-${world}`}
      aria-label="Portfolio character companions"
    >
      <div
        className="character-caption"
        aria-live="polite"
        key={`${world}-${section}-${featured}-${message}`}
      >
        <strong>{activeCharacter.name}</strong>
        <span>{copy}</span>
      </div>

      <div className={`character-cast character-cast-${world}`}>
        {cast.map((character, index) => (
          <div
            key={character.name}
            className={[
              'character-member',
              `character-member-${character.name.toLowerCase()}`,
              index === featured ? 'character-featured' : '',
            ].join(' ')}
          >
            <img
              className="character-art"
              src={character.src}
              alt={character.name}
              loading="eager"
              draggable={false}
            />

            <span className="character-name">
              {character.name}
            </span>
          </div>
        ))}
      </div>

      <span className="character-location">
        {sections[section] || section.toUpperCase()}
      </span>

      <button
        type="button"
        className="character-hide"
        onClick={() => setHidden(true)}
        aria-label="Hide character companions"
        title="Hide companions"
      >
        ×
      </button>
    </aside>
  );
}
