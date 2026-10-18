import { useState } from 'react';
import { ArrowLeft, ArrowRight, Award } from 'lucide-react';
import achievements from '@/data/achievements.json';

export function Achievements() {
  const [activeIndex, setActiveIndex] = useState(0);
  if (achievements.length === 0) return null;

  const move = (direction: number) => {
    setActiveIndex((index) => (index + direction + achievements.length) % achievements.length);
  };

  return (
    <section className="section achievements-section" id="achievements" aria-labelledby="achievements-title">
      <div className="section-heading">
        <h2 className="section-title" id="achievements-title">#3 <em>Awards &amp; Achievements</em></h2>
        <p className="section-intro">Milestones in learning, competing, and teaching.</p>
        <p className="achievement-sample-note">Sample achievements · Dummy data for preview</p>
      </div>
      <div className="achievement-carousel" role="region" aria-roledescription="carousel" aria-label="Awards and achievements"
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            move(event.key === 'ArrowLeft' ? -1 : 1);
          }
        }}>
        <div className="achievement-viewport">
          <div className="achievement-track" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
            {achievements.map((achievement, index) => (
              <article className="achievement-slide" key={achievement.id} role="group" aria-roledescription="slide"
                aria-label={`${index + 1} of ${achievements.length}`} aria-hidden={index !== activeIndex}>
                <div className="achievement-distinction">
                  <Award size={44} strokeWidth={1.3} aria-hidden="true" />
                  <span className="achievement-award">{achievement.award}</span>
                  <span className="achievement-meta">{achievement.level} · {achievement.year}</span>
                </div>
                <div className="achievement-copy">
                  <p className="achievement-meta">{achievement.organizer}</p>
                  <h3>{achievement.title}</h3>
                  <p className="achievement-description">{achievement.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="achievement-controls">
          <p className="achievement-counter" role="status" aria-live="polite" aria-atomic="true">
            <span className="sr-only">Achievement </span>{String(activeIndex + 1).padStart(2, '0')} / {String(achievements.length).padStart(2, '0')}
            <span className="sr-only">: {achievements[activeIndex].title}</span>
          </p>
          <div className="achievement-dots" aria-label="Choose an achievement">
            {achievements.map((achievement, index) => (
              <button type="button" key={achievement.id} className="achievement-dot" aria-label={`Show ${achievement.title}`}
                aria-current={index === activeIndex ? 'true' : undefined} onClick={() => setActiveIndex(index)}>
                <span />
              </button>
            ))}
          </div>
          <div className="achievement-arrows">
            <button type="button" aria-label="Previous achievement" onClick={() => move(-1)}><ArrowLeft size={18} /></button>
            <button type="button" aria-label="Next achievement" onClick={() => move(1)}><ArrowRight size={18} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
