'use client';

import { useEffect, useState } from 'react';
import type { HeroSliderProps } from '@/features/puck/types/puck.types';
import { cn } from '@/lib/utils';

export function HeroSliderWidget({
  slides,
  showArrows = true,
  showDots = true,
  autoScroll = false,
  autoScrollInterval = 5000,
  scrollDirection = 'right',
  align = 'center',
  theme = 'dark',
  layout,
}: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!autoScroll || slides.length < 2) {
      return;
    }

    const intervalId = window.setInterval(
      () => {
        setActiveIndex((index) => {
          return scrollDirection === 'left'
            ? (index - 1 + slides.length) % slides.length
            : (index + 1) % slides.length;
        });
      },
      Math.max(autoScrollInterval, 1000)
    );

    return () => {
      window.clearInterval(intervalId);
    };
  }, [autoScroll, autoScrollInterval, scrollDirection, slides.length]);

  if (slides.length === 0) {
    return null;
  }

  const slide = slides[activeIndex];
  const isDark = theme === 'dark';

  function moveSlide(direction: -1 | 1) {
    setActiveIndex((index) => {
      return (index + direction + slides.length) % slides.length;
    });
  }

  return (
    <section
      aria-label="Featured content"
      aria-roledescription="carousel"
      style={{ padding: layout?.padding }}
      className={cn(
        'relative isolate flex min-h-[32rem] items-center overflow-hidden bg-cover bg-center px-6 py-20 sm:px-12',
        isDark ? 'bg-gray-950 text-white' : 'bg-gray-100 text-gray-950',
        align === 'left' && 'text-left',
        align === 'center' && 'text-center',
        align === 'right' && 'text-right'
      )}
    >
      {slide.bgImage ? (
        <div
          aria-hidden="true"
          style={{
            backgroundImage: `linear-gradient(${isDark ? '90deg, rgba(0,0,0,.8), rgba(0,0,0,.25)' : '90deg, rgba(255,255,255,.9), rgba(255,255,255,.35)'}), url("${slide.bgImage}")`,
          }}
          className="absolute inset-0 -z-10 bg-cover bg-center"
        />
      ) : null}

      <div className="mx-auto w-full max-w-7xl">
        <div
          key={activeIndex}
          aria-live="polite"
          className={cn(
            'max-w-3xl animate-in fade-in duration-500',
            align === 'center' && 'mx-auto',
            align === 'right' && 'ml-auto'
          )}
        >
          {slide.badge ? (
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em]">{slide.badge}</p>
          ) : null}
          <h1 className="font-serif text-4xl font-medium leading-tight sm:text-6xl">
            {slide.title}
          </h1>
          {slide.description ? (
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed opacity-85 sm:text-lg">
              {slide.description}
            </p>
          ) : null}
          {slide.ctaLabel ? (
            <a
              href="#contact"
              className={cn(
                'mt-8 inline-flex rounded px-6 py-3 text-sm font-semibold',
                isDark ? 'bg-white text-gray-950' : 'bg-gray-950 text-white'
              )}
            >
              {slide.ctaLabel}
            </a>
          ) : null}
        </div>
      </div>

      {showArrows && slides.length > 1 ? (
        <div className="absolute inset-x-4 top-1/2 flex -translate-y-1/2 justify-between sm:inset-x-8">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => {
              moveSlide(-1);
            }}
            className="rounded-full border border-current/30 bg-black/20 px-3 py-2 text-2xl backdrop-blur"
          >
            <span aria-hidden="true">‹</span>
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => {
              moveSlide(1);
            }}
            className="rounded-full border border-current/30 bg-black/20 px-3 py-2 text-2xl backdrop-blur"
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>
      ) : null}

      {showDots && slides.length > 1 ? (
        <div className="absolute inset-x-0 bottom-6 flex justify-center gap-2">
          {slides.map((item, index) => (
            <button
              key={`${item.title}-${String(index)}`}
              type="button"
              aria-label={`Go to slide ${String(index + 1)}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              onClick={() => {
                setActiveIndex(index);
              }}
              className={cn(
                'h-2.5 w-2.5 rounded-full border border-current',
                index === activeIndex ? 'bg-current' : 'bg-transparent'
              )}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
