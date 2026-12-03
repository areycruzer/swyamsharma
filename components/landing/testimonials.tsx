"use client";

import { HackathonCounter } from "@/components/landing/hackathon-counter";
import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { hackathons } from "@/config/portfolio-record";
import { hackathonWins } from "@/config/site-client";
import type { Testimonial } from "@/config/types";
import { cn } from "@/lib/utils";

import { ArrowUpRightCircle } from "@/components/shared/site-icons";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ComponentProps,
  type PointerEvent as ReactPointerEvent,
} from "react";

const MARQUEE_SPEED = 64;
const MARQUEE_SPEED_HOVER = 24;
const MARQUEE_GAP = 15;
/* Must match the slide's w-85 / md:w-87.5 classes. */
const SLIDE_WIDTH = 340;
const SLIDE_WIDTH_MD = 350;

const stickers = ["globe", "models", "work-open", "sparkles", "usage", "reactions", "bookshelf", "terminal", "activity-music", "activity-competing"];
const featuredWinIcons = new Map<string, ComponentProps<typeof PortfolioSticker>["name"]>([
  ["Smart India Hackathon", "work-open"],
  ["KIET AI Hackathon", "sparkles"],
  ["HashHacks 7.0", "reactions"],
]);
const featuredWins = hackathons.flatMap((event) => {
  const icon = featuredWinIcons.get(event.title);
  return icon ? [{ ...event, icon }] : [];
});
const remainingEvents = hackathons.filter((event) => !featuredWinIcons.has(event.title));
const enabledTestimonials: Testimonial[] = remainingEvents.map((event, index) => ({
  id: event.title, name: event.title, role: [event.date, event.outcome].filter(Boolean).join(" · "),
  content: event.summary ?? event.outcome ?? event.title, avatar: event.title[0],
  image: `/images/portfolio-stickers/${stickers[index % stickers.length]}.svg`,
  href: event.links?.[0]?.href, order: index,
}));
const marqueeSplit = Math.ceil(enabledTestimonials.length / 2);
const marqueeTop = enabledTestimonials.slice(0, marqueeSplit);
const marqueeBottom = enabledTestimonials.slice(marqueeSplit);

/* One copy of the row plus the gap that follows it, at the shared px/s. */
function marqueeDuration(count: number, slideWidth: number) {
  return (count * (slideWidth + MARQUEE_GAP)) / MARQUEE_SPEED;
}

/* The marquee is a CSS animation, so hover only changes its playback rate
   instead of writing a transform every frame. */
function setPlaybackRate(element: HTMLElement, rate: number) {
  for (const animation of element.getAnimations()) {
    animation.playbackRate = rate;
  }
}

function handlePointerEnter(event: ReactPointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse") return;
  setPlaybackRate(event.currentTarget, MARQUEE_SPEED_HOVER / MARQUEE_SPEED);
}

function handlePointerLeave(event: ReactPointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse") return;
  setPlaybackRate(event.currentTarget, 1);
}

function TestimonialSlide({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure
      className={cn(
        "group relative flex w-85 shrink-0 flex-col border-x border-border px-4 py-3.5 transition-colors hover:bg-muted/10 md:w-87.5",
        testimonial.href && "cursor-pointer",
      )}
    >
      <div className="blueprint-bg pointer-events-none absolute inset-0 opacity-50 transition-opacity group-hover:opacity-100" />

      <div className="relative z-10 flex flex-1 flex-col">
        {testimonial.href ? (
          <a
            href={testimonial.href}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 z-20"
            aria-label={`Read about ${testimonial.name}`}
          />
        ) : null}
        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
          {testimonial.content}
        </p>

        <figcaption className="mt-auto flex items-center gap-3 pt-3">
          <Avatar className="size-8">
            <AvatarImage
              src={testimonial.image}
              alt={testimonial.name}
              loading="lazy"
              decoding="async"
            />
            <AvatarFallback>{testimonial.avatar}</AvatarFallback>
          </Avatar>

          <div className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-medium tracking-tight">
              {testimonial.name}
            </span>
            <span className="truncate font-mono text-[10px] tracking-wider text-muted-foreground/60">
              {testimonial.role}
            </span>
          </div>
        </figcaption>
      </div>
    </figure>
  );
}

function TestimonialsTrack({
  items,
  reverse = false,
  borderTop = true,
  paused = false,
}: {
  items: Testimonial[];
  reverse?: boolean;
  borderTop?: boolean;
  paused?: boolean;
}) {
  return (
    <div
      className={cn(
        "overflow-clip border-b border-border",
        borderTop && "border-t",
      )}
    >
      <div
        className="testimonial-marquee"
        data-reverse={reverse ? "true" : undefined}
        data-paused={paused ? "true" : undefined}
        style={
          {
            "--marquee-duration": `${marqueeDuration(items.length, SLIDE_WIDTH)}s`,
            "--marquee-duration-md": `${marqueeDuration(items.length, SLIDE_WIDTH_MD)}s`,
          } as CSSProperties
        }
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 gap-[15px] pr-[15px]">
            {items.map((testimonial) => (
              <TestimonialSlide
                key={`${copy}-${testimonial.id}`}
                testimonial={testimonial}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="border-t border-dashed pt-8">
      <div className="no-js-visible section-heading mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2>Hackathons</h2>
        <HackathonCounter wins={hackathonWins} />
      </div>
      <ul aria-label="Featured hackathon wins" className="mb-3 grid divide-y divide-border border-y sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {featuredWins.map((event) => (
          <li key={event.title}>
            <a
              href={event.links?.[0]?.href}
              className="flex h-full items-center gap-3 px-4 py-3 hover:bg-muted/20 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
            >
              <PortfolioSticker name={event.icon} size={32} className="size-8 shrink-0" />
              <span>
                <span className="block font-mono text-[11px] font-medium text-primary">{event.outcome}</span>
                <span className="mt-0.5 block text-sm font-medium">{event.title}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="relative mb-[15px] flex flex-col">
        <TestimonialsTrack items={marqueeTop} paused={!inView} />
        {marqueeBottom.length > 0 && (
          <TestimonialsTrack
            items={marqueeBottom}
            reverse
            borderTop={false}
            paused={!inView}
          />
        )}
        {/* pointer-events-none: these sit at z-10 above the slider and would
            otherwise swallow interaction in the outer 32px on each side. */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-linear-to-r from-background to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-linear-to-l from-background to-transparent z-10" />
      </div>

      <details className="group border-y">
        <summary className="flex cursor-pointer list-none items-center justify-center gap-2 py-4 font-sans text-xs text-muted-foreground transition-colors hover:text-foreground">
          Explore {hackathons.length} selected events
          <ArrowUpRightCircle className="size-3.5" />
        </summary>
        <ul className="divide-y border-t">
          {[...featuredWins, ...remainingEvents].map((event) => (
            <li key={event.title} className="px-6 py-3 text-sm">
              <h3 className="font-medium">{event.title} <span className="font-mono text-xs font-normal text-muted-foreground">{event.date}</span></h3>
              {event.outcome && <p className="mt-1 text-xs">{event.outcome}</p>}
              {event.summary && <p className="mt-1 leading-relaxed text-muted-foreground">{event.summary}</p>}
              {event.links?.map((link) => <a key={link.href} href={link.href} className="mr-3 text-xs underline">{link.label}</a>)}
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
