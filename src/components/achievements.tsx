import { useEffect, useState } from 'react';
import { Award, ImageIcon } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, type CarouselApi } from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import achievementData from '@/data/achievements.json';

type Achievement = Omit<(typeof achievementData)[number], 'image'> & { image: string | null };
const achievements: Achievement[] = achievementData;

function AchievementImage({ achievement }: { achievement: Achievement }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="achievement-media">
      {achievement.image && !failed ? (
        <img src={achievement.image} alt={achievement.imageAlt} loading="lazy"
          style={{ objectFit: achievement.imageFit === 'cover' ? 'cover' : 'contain' }}
          onError={() => setFailed(true)} />
      ) : (
        <div className="achievement-image-placeholder">
          <ImageIcon size={36} strokeWidth={1.3} aria-hidden="true" />
          <span>{failed ? 'Image unavailable' : 'Achievement image coming soon'}</span>
        </div>
      )}
    </div>
  );
}

export function Achievements() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [api, setApi] = useState<CarouselApi>();
  useEffect(() => {
    if (!api) return;
    const update = () => setActiveIndex(api.selectedScrollSnap());
    update();
    api.on('select', update);
    api.on('reInit', update);
    return () => { api.off('select', update); api.off('reInit', update); };
  }, [api]);
  if (achievements.length === 0) return null;

  return (
    <section className="section achievements-section" id="achievements" aria-labelledby="achievements-title">
      <div className="section-heading">
        <h2 className="section-title" id="achievements-title">#3 <em>Awards &amp; Achievements</em></h2>
        <p className="section-intro">Milestones in learning, competing, and teaching.</p>
      </div>
      <Carousel className="achievement-carousel" aria-label="Awards and achievements" setApi={setApi} opts={{ loop: true }}>
        <CarouselContent className="achievement-track">
            {achievements.map((achievement, index) => (
              <CarouselItem className="achievement-slide" key={achievement.id}
                aria-label={`${index + 1} of ${achievements.length}`} aria-hidden={index !== activeIndex}>
                <AchievementImage key={`${achievement.image}`} achievement={achievement} />
                <div className="achievement-copy">
                  <div className="achievement-distinction">
                    <span className="achievement-award"><Award size={20} strokeWidth={1.3} aria-hidden="true" />{achievement.award}</span>
                    <span className="achievement-separator" aria-hidden="true">·</span>
                    <span className="achievement-meta">{achievement.level} · {achievement.year}</span>
                  </div>
                  <h3>{achievement.title}</h3>
                  <p className="achievement-meta achievement-organizer">{achievement.organizer}</p>
                  <p className="achievement-description">{achievement.description}</p>
                </div>
              </CarouselItem>
            ))}
        </CarouselContent>
        <div className="achievement-controls">
          <p className="achievement-counter" role="status" aria-live="polite" aria-atomic="true">
            <span className="sr-only">Achievement </span>{String(activeIndex + 1).padStart(2, '0')} / {String(achievements.length).padStart(2, '0')}
            <span className="sr-only">: {achievements[activeIndex].title}</span>
          </p>
          <div className="achievement-dots" aria-label="Choose an achievement">
            {achievements.map((achievement, index) => (
              <Button variant="ghost" type="button" key={achievement.id} className="achievement-dot" aria-label={`Show ${achievement.title}`}
                aria-current={index === activeIndex ? 'true' : undefined} onClick={() => api?.scrollTo(index, window.matchMedia('(prefers-reduced-motion: reduce)').matches)}>
                <span />
              </Button>
            ))}
          </div>
          <div className="achievement-arrows">
            <CarouselPrevious placement="inline" className="achievement-arrow" aria-label="Previous achievement" />
            <CarouselNext placement="inline" className="achievement-arrow" aria-label="Next achievement" />
          </div>
        </div>
      </Carousel>
    </section>
  );
}
