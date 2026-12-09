import { useEffect, useState } from 'react';
import portrait from '@/assets/me.jpg';
import keyboardPortrait from '@/assets/me.png';

const portraits = [
  { src: portrait, alt: 'Portrait of Muhammad Zulfiansyah Bayu Pratama' },
  { src: keyboardPortrait, alt: 'Muhammad Zulfiansyah Bayu Pratama playing the keyboard' },
];

export function HeroPortrait() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActiveIndex((index) => (index + 1) % portraits.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return (
    <figure className="hero-photo">
      <div className="hero-portrait-stack">
        {portraits.map((photo, index) => (
          <img key={photo.src} src={photo.src} alt={photo.alt}
            className="hero-portrait-image" data-active={activeIndex === index}
            aria-hidden={activeIndex !== index} />
        ))}
      </div>
    </figure>
  );
}
