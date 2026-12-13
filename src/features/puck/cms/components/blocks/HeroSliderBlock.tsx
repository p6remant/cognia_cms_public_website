'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { resolvePageContainerClass } from '@/features/puck/cms/utils/page-layout';

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function getString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback;
}

function getRecords(value: unknown): JsonRecord[] {
  if (!Array.isArray(value)) return [];
  return value.filter(isRecord);
}

function getClasses(props: JsonRecord): Record<string, string> {
  const styles = isRecord(props.styles) ? props.styles : null;
  const classes = styles && isRecord(styles.classes) ? styles.classes : null;
  if (!classes) return {};
  const out: Record<string, string> = {};
  for (const [key, entry] of Object.entries(classes)) {
    if (typeof entry === 'string' && entry.trim()) {
      out[key] = entry;
    }
  }
  return out;
}

function getNodeStyle(props: JsonRecord): JsonRecord | undefined {
  if (!isRecord(props.style)) return undefined;
  return props.style;
}

function hasRenderableContent(value: unknown): boolean {
  if (typeof value === 'string') return value.trim().length > 0;
  return value != null;
}

function getRenderableContent(value: unknown): ReactNode {
  if (typeof value === 'string' || typeof value === 'number') return value;
  return null;
}

/**
 * Supplied-template HeroSlider renderer. Design-path HeroSlider nodes are
 * Section + Carousel presets and never reach this component.
 */
export function HeroSliderBlock(props: JsonRecord) {
  const classes = getClasses(props);
  const slides = getRecords(props.slides);
  const anchorId = getString(props.anchorId);
  const autoplayDurationMs =
    typeof props.autoplayDurationMs === 'number' && props.autoplayDurationMs >= 1000
      ? props.autoplayDurationMs
      : 0;

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (autoplayDurationMs <= 0 || slides.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, autoplayDurationMs);
    return () => {
      window.clearInterval(timer);
    };
  }, [autoplayDurationMs, slides.length]);

  const safeIndex = slides.length > 0 ? activeIndex % slides.length : 0;
  const activeSlide = slides[safeIndex] ?? {
    title: 'Strategic Legal Excellence',
    subtitle: 'Premier corporate, commercial, and appellate counsel.',
    buttonText: 'CONTACT NOW',
    buttonHref: '#contact',
    image: '',
  };
  const slideImage = getString(activeSlide.image) || getString(activeSlide.bgImage);
  const slideSubtitle = activeSlide.subtitle ?? activeSlide.description;
  const slideButtonText = activeSlide.buttonText ?? activeSlide.ctaLabel;
  const slideButtonHref = getString(activeSlide.buttonHref, '#contact');

  return (
    <section
      id={anchorId || undefined}
      className={
        classes.section ||
        'relative flex w-full min-h-[580px] items-center overflow-hidden bg-[#eae6e1] select-none sm:min-h-[620px] lg:min-h-[680px]'
      }
      style={getNodeStyle(props)}
      data-template-node=""
    >
      {slideImage ? (
        <img
          src={slideImage}
          alt={getString(activeSlide.title) || 'Hero slide'}
          className="absolute inset-0 z-0 h-full w-full object-cover transition-opacity duration-700"
        />
      ) : null}
      <div
        aria-hidden="true"
        className={
          classes.overlay ||
          'pointer-events-none absolute inset-0 z-10 bg-white/25 backdrop-blur-[0.5px]'
        }
      />

      <div
        className={resolvePageContainerClass(
          classes.contentContainer ||
            'relative z-20 mx-auto w-full max-w-[1200px] px-6 pt-16 pb-36 sm:px-12 lg:px-16 lg:pb-44'
        )}
      >
        <div className={classes.accentBar || 'mb-6 h-[3px] w-12 bg-[#1a1a1a]'} aria-hidden="true" />
        <h1
          className={
            classes.title ||
            'mb-6 font-sans text-4xl leading-[1.15] font-bold tracking-tight text-[#1a1a1a] sm:text-5xl lg:text-[62px]'
          }
        >
          {getRenderableContent(activeSlide.title)}
        </h1>
        {hasRenderableContent(slideSubtitle) ? (
          <p
            className={
              classes.subtitle ||
              'mb-8 max-w-xl font-sans text-sm leading-relaxed whitespace-pre-line text-[#1a1a1a]/80 sm:text-base'
            }
          >
            {getRenderableContent(slideSubtitle)}
          </p>
        ) : null}
        {hasRenderableContent(slideButtonText) ? (
          <a
            href={slideButtonHref}
            className={
              classes.ctaButton ||
              'inline-flex items-center space-x-3 rounded-[2px] bg-[#b5966d] px-8 py-4 text-xs font-bold tracking-[0.2em] text-white uppercase transition-all hover:bg-[#a3845b]'
            }
          >
            <span>{getRenderableContent(slideButtonText)}</span>
            <span aria-hidden="true">→</span>
          </a>
        ) : null}

        {slides.length > 1 ? (
          <div className="mt-8 flex items-center gap-2.5">
            {slides.map((slide, idx) => {
              const isCurrent = idx === safeIndex;
              return (
                <button
                  key={getString(slide.id, `hero-slide-dot-${String(idx)}`)}
                  type="button"
                  aria-label={`Go to slide ${String(idx + 1)}`}
                  aria-current={isCurrent ? 'true' : undefined}
                  onClick={() => {
                    setActiveIndex(idx);
                  }}
                  className={`h-2 cursor-pointer rounded-full transition-all ${
                    isCurrent ? 'w-8 bg-[#b5966d]' : 'w-2.5 bg-[#1a1a1a]/35 hover:bg-[#1a1a1a]/65'
                  }`}
                />
              );
            })}
          </div>
        ) : null}
      </div>

      {slides.length > 1 ? (
        <>
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => {
              setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
            }}
            className="absolute top-1/2 left-3 z-30 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[2px] bg-white/80 text-[#1a1a1a] shadow-sm backdrop-blur-xs transition hover:bg-[#b5966d] hover:text-white sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => {
              setActiveIndex((prev) => (prev + 1) % slides.length);
            }}
            className="absolute top-1/2 right-3 z-30 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[2px] bg-white/80 text-[#1a1a1a] shadow-sm backdrop-blur-xs transition hover:bg-[#b5966d] hover:text-white sm:right-6"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </>
      ) : null}
    </section>
  );
}
