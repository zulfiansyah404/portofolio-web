import { useEffect, useState } from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, type CarouselApi } from '@/components/ui/carousel';
import { ImageIcon } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import type experienceData from '@/data/work-experiences.json';

type Experience = (typeof experienceData)[number];

function ExperienceCover({ experience }: { experience: Experience }) {
  const [failed, setFailed] = useState(false);
  return <div className="experience-cover">
    {experience.coverImage && !failed ? (
      <img src={experience.coverImage} alt={`${experience.organization} cover`} loading="lazy" onError={() => setFailed(true)} />
    ) : <span className="experience-cover-placeholder"><ImageIcon size={30} strokeWidth={1.3} aria-hidden="true" />Documentation coming soon</span>}
  </div>;
}

export function ExperienceCarousel({ experiences }: { experiences: Experience[] }) {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!api) return;
    const update = () => {
      setSelected(api.selectedScrollSnap());
    };
    update();
    api.on('select', update);
    api.on('reInit', update);
    return () => { api.off('select', update); api.off('reInit', update); };
  }, [api]);

  return (
    <Carousel className="work-carousel" aria-label="Work experiences" setApi={setApi}
      opts={{ align: 'center', containScroll: false, loop: experiences.length > 2 }}>
      <CarouselContent className="work-carousel-track">
          {experiences.map((experience, index) => (
            <CarouselItem className="work-carousel-slide" key={experience.id}
              aria-label={`${index + 1} of ${experiences.length}`} data-active={selected === index}>
              <article className="experience-card" data-testid={`card-experience-${experience.id}`}>
                <ExperienceCover experience={experience} />
                <div className="experience-card-content">
                  <h3>{experience.organization}</h3>
                  <p className="experience-card-role">{experience.role}</p>
                  <p className="experience-card-period">{experience.period}</p>
                  <Dialog>
                    <DialogTrigger className="experience-dialog-trigger" onFocus={() => api?.scrollTo(index, reducedMotion)}>
                      View details <span aria-hidden="true">↗</span>
                    </DialogTrigger>
                    <DialogContent className="experience-dialog" onKeyDown={(event) => event.stopPropagation()}>
                      <DialogTitle className="experience-dialog-title">{experience.organization}</DialogTitle>
                      <DialogDescription className="experience-dialog-meta">{experience.role}<br />{experience.location} · {experience.period}</DialogDescription>
                      <ul className="experience-dialog-descriptions">
                        {experience.descriptions.map((description, index) => <li key={index}>{description}</li>)}
                      </ul>
                    </DialogContent>
                  </Dialog>
                </div>
              </article>
            </CarouselItem>
          ))}
      </CarouselContent>
      <div className="work-carousel-controls">
        <CarouselPrevious className="work-carousel-arrow work-carousel-prev" aria-label="Previous experience" />
        <p className="work-carousel-counter" role="status" aria-live="polite" aria-atomic="true"><span className="sr-only">Experience </span>{String(selected + 1).padStart(2, '0')} / {String(experiences.length).padStart(2, '0')}</p>
        <CarouselNext className="work-carousel-arrow work-carousel-next" aria-label="Next experience" />
      </div>
    </Carousel>
  );
}
