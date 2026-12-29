/**
 * @registry name="carousel" type="ui" title="Carousel" description="Accessible keyboard-navigable slide deck for university campus bulletins and public service guides." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Button } from "./button";

export interface CarouselSlide {
  id: string;
  title: string;
  subtitle?: string;
  content: React.ReactNode;
}

export interface CarouselProps {
  slides: CarouselSlide[];
  className?: string;
}

export function Carousel({ slides, className }: CarouselProps) {
  const [index, setIndex] = React.useState(0);
  if (slides.length === 0) return null;

  const current = slides[index % slides.length];
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Trình chiếu thông tin"
      className={cn("gov-card p-4", className)}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <div className="text-sm font-semibold text-[var(--gov-text)]">{current.title}</div>
          {current.subtitle && (
            <div className="text-xs text-[var(--gov-muted)] mt-0.5">{current.subtitle}</div>
          )}
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <Button variant="outline" size="sm" onClick={prev} aria-label="Trang trước">
            ←
          </Button>
          <span className="text-xs font-mono text-[var(--gov-muted)] px-1.5 gov-tabular">
            {index + 1}/{slides.length}
          </span>
          <Button variant="outline" size="sm" onClick={next} aria-label="Trang tiếp">
            →
          </Button>
        </div>
      </div>
      <div className="rounded-[var(--gov-radius-sm)] border border-[var(--gov-border)] bg-[var(--gov-surface-alt)]/50 p-4">
        {current.content}
      </div>
      <div className="mt-3 flex items-center justify-center gap-2">
        {slides.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            aria-label={`Chuyển đến ${s.title}`}
            onClick={() => setIndex(idx)}
            className={cn(
              "h-2 rounded-full transition-[width,background-color] duration-[var(--gov-dur-fast)] ease-[var(--gov-ease-out)] cursor-pointer",
              idx === index
                ? "w-6 bg-[var(--gov-primary)]"
                : "w-2 bg-[var(--gov-border-strong)]",
            )}
          />
        ))}
      </div>
    </div>
  );
}
