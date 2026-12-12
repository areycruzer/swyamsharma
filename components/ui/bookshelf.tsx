"use client";

import { LazyMotion, m, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type SyntheticEvent } from "react";
import { cn } from "@/lib/utils";
import { reveal, revealDelay } from "@/lib/motion";
import styles from "./bookshelf.module.css";
import manga from "./manga-volume.module.css";

// Load layout-projection features lazily so routes only download domMax when
// the bookshelf hydrates, while keeping the component self-contained for registry consumers.
const loadDomMax = () => import("motion/react").then((mod) => mod.domMax);

const TRANSITION = { duration: 0.38, ease: [0.22, 1, 0.36, 1] as const };
const LIFT_TRANSITION = {
  type: "spring",
  stiffness: 340,
  damping: 25,
  mass: 0.7,
} as const;

export interface BookshelfBook {
  id: string;
  title: string;
  author: string;
  cover: { src: string; width: number; height: number; alt: string };
  spine: { src: string; height: number; width: number };
  /** Real product screenshot shown on the opened cover. */
  preview?: string;
  href?: string;
  liveUrl?: string;
  tagline?: string;
}

export interface BookshelfProps {
  /** Books render in the supplied order. IDs must be unique and stable. */
  books: readonly BookshelfBook[];
  /** Initially open book. Missing or unknown IDs start with every book closed. */
  defaultBookId?: string | null;
  label?: string;
  emptyMessage?: string;
  coverUnavailableMessage?: string;
  /** Closed-book hover lift in pixels, clamped to 0 through 20. */
  liftAmount?: number;
  /** Optional once-only entrance for shelves below the fold. */
  revealOnScroll?: boolean;
  className?: string;
}

const SPINE_TONES = ["#0b0b0b", "#f4efe6", "#f6832e", "#0b0b0b", "#f4efe6"] as const;

function volumeTitle(book: BookshelfBook) {
  return book.title.split(" · ")[0];
}

function MangaSpine({ book, index }: { book: BookshelfBook; index: number }) {
  const tone = SPINE_TONES[index % SPINE_TONES.length];
  const dark = tone === "#0b0b0b";
  return (
    <span
      className={manga.spine}
      style={{ background: tone, color: dark ? "#f4efe6" : "#0b0b0b" }}
    >
      <span className={manga.spineMark}>S</span>
      <span className={manga.spineTitle}>{volumeTitle(book)}</span>
      <span className={manga.spineBand} />
      <span className={manga.spineVol}>{String(index + 1).padStart(2, "0")}</span>
    </span>
  );
}

/** The cover lives inside the book's toggle button, so links are spans that navigate on activation. */
function CoverLink({
  href,
  label,
  external,
  accent,
}: {
  href: string;
  label: string;
  external?: boolean;
  accent?: boolean;
}) {
  const open = (event: SyntheticEvent) => {
    event.stopPropagation();
    event.preventDefault();
    if (external || /^https?:/.test(href)) window.open(href, "_blank", "noopener,noreferrer");
    else window.location.assign(href);
  };
  return (
    <span
      role="link"
      tabIndex={0}
      className={cn(manga.coverLink, accent && manga.coverLinkAccent)}
      onClick={open}
      onPointerDown={(event) => event.stopPropagation()}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") open(event);
      }}
    >
      {label}
    </span>
  );
}

function BookCover({
  book,
  index,
  unavailableMessage,
}: {
  book: BookshelfBook;
  index: number;
  unavailableMessage: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <span className={cn(styles.cover, manga.cover)}>
      <span className={manga.coverTop}>
        <span className={manga.coverTitle}>{volumeTitle(book)}</span>
        <span className={manga.coverVol}>
          VOL.<b>{String(index + 1).padStart(2, "0")}</b>
        </span>
      </span>
      <span className={manga.coverActions}>
        {book.tagline && <span className={manga.coverTagline}>{book.tagline}</span>}
        <span className={manga.coverButtons}>
          {book.href && <CoverLink href={book.href} label="View project" />}
          {book.liveUrl && <CoverLink href={book.liveUrl} label="Live ↗" external accent />}
        </span>
      </span>
      {failed ? (
        <span className={styles.fallback}>
          <span>{book.title}</span>
          <span>{book.author}</span>
          <span>{unavailableMessage}</span>
        </span>
      ) : (
        // Consumer artwork needs no Next.js loader or domain configuration.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={book.preview ?? book.cover.src}
          width={book.cover.width}
          height={book.cover.height}
          alt={book.cover.alt}
          loading="lazy"
          decoding="async"
          className={cn(styles.coverImage, manga.coverImage)}
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}

export function Bookshelf({
  books,
  defaultBookId = null,
  label = "Bookshelf",
  emptyMessage = "More books will find their way here.",
  coverUnavailableMessage = "Cover unavailable",
  liftAmount = 10,
  revealOnScroll = false,
  className,
}: BookshelfProps) {
  const [selectedId, setSelectedId] = useState<string | null>(() =>
    books.some((book) => book.id === defaultBookId) ? defaultBookId : null,
  );
  const activeId = books.some((book) => book.id === selectedId)
    ? selectedId
    : null;
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const instant = reduceMotion !== false;
  const transition = instant ? { duration: 0 } : TRANSITION;
  const lift = Number.isFinite(liftAmount)
    ? Math.min(20, Math.max(0, liftAmount))
    : 10;

  useEffect(() => {
    function dismissOutside(event: PointerEvent) {
      const target = event.target;
      if (
        target instanceof Element &&
        root.current?.contains(target) &&
        target.closest("[data-bookshelf-book]")
      ) {
        return;
      }
      // The header floats over the page; pressing its controls (theme,
      // search, GitHub, menu) must not close an open book.
      if (target instanceof Element && target.closest("header")) {
        return;
      }
      setSelectedId(null);
    }

    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setSelectedId(null);
      setHoveredId(null);
    }

    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, []);

  useEffect(() => {
    if (!activeId) return;
    const book = root.current?.querySelector<HTMLElement>(
      `[data-bookshelf-book="${CSS.escape(activeId)}"]`,
    );
    const position = book?.parentElement;
    const railElement = rail.current;
    if (!position || !railElement) return;
    const max = railElement.scrollWidth - railElement.clientWidth;
    const centered =
      position.offsetLeft -
      (railElement.clientWidth - position.offsetWidth) / 2;
    const next = Math.max(0, Math.min(max, centered));
    if (Math.abs(next - railElement.scrollLeft) > 1) {
      railElement.scrollLeft = next;
    }
  }, [activeId, books]);

  if (books.length === 0) {
    return (
      <div
        role="group"
        aria-label={label}
        className={cn(styles.shelf, className)}
      >
        <p className="px-6 py-16 text-sm text-muted-foreground">
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <LazyMotion features={loadDomMax}>
    <div
      ref={root}
      role="group"
      aria-label={label}
      className={cn(styles.shelf, className)}
    >
      <noscript>
        <style>{`.${styles.reveal} { opacity: 1 !important; transform: none !important; }`}</style>
      </noscript>
      <div ref={rail} className={styles.rail}>
        <div className={styles.books}>
          {books.map((book, index) => {
            const active = activeId === book.id;
            const bookStyle = {
              "--book-height": `${book.spine.height}px`,
              "--spine-width": `${book.spine.width}px`,
              "--cover-ratio": book.cover.width / book.cover.height,
            } as CSSProperties;

            return (
              <m.div
                key={book.id}
                className={styles.reveal}
                {...(revealOnScroll && !reduceMotion
                  ? reveal({
                      y: 28,
                      delay: revealDelay(index, 0.06, 0.36),
                      margin: "0px 0px -120px 0px",
                      amount: 0.3,
                    })
                  : { initial: false })}
              >
                <m.button
                  type="button"
                  layout="position"
                  transition={transition}
                  data-bookshelf-book={book.id}
                  data-open={active}
                  className={styles.book}
                  style={bookStyle}
                  aria-label={`${book.title}, by ${book.author}`}
                  aria-pressed={active}
                  onPointerEnter={(event) => {
                    if (
                      event.pointerType === "mouse" &&
                      window.matchMedia("(hover: hover) and (pointer: fine)")
                        .matches
                    ) {
                      setHoveredId(book.id);
                    }
                  }}
                  onPointerLeave={() => setHoveredId(null)}
                  onClick={() =>
                    setSelectedId((current) =>
                      current === book.id ? null : book.id,
                    )
                  }
                >
                  <m.span
                    className={styles.artwork}
                    initial={false}
                    animate={{
                      y:
                        !instant && !active && hoveredId === book.id
                          ? -lift
                          : 0,
                    }}
                    transition={
                      instant
                        ? { duration: 0 }
                        : active
                          ? TRANSITION
                          : LIFT_TRANSITION
                    }
                  >
                    <m.span
                      className={styles.volume}
                      initial={false}
                      animate={{ opacity: active ? 1 : 0 }}
                      transition={{ duration: instant ? 0 : 0.18 }}
                      aria-hidden="true"
                    >
                      <BookCover
                        key={book.cover.src}
                        book={book}
                        index={index}
                        unavailableMessage={coverUnavailableMessage}
                      />
                    </m.span>
                    <m.span
                      className={styles.spine}
                      initial={false}
                      animate={{ opacity: active ? 0 : 1 }}
                      transition={{ duration: instant ? 0 : 0.18 }}
                      aria-hidden="true"
                    >
                      <MangaSpine book={book} index={index} />
                    </m.span>
                  </m.span>
                </m.button>
              </m.div>
            );
          })}
        </div>
      </div>
      <div className={styles.baseline} aria-hidden="true" />
    </div>
    </LazyMotion>
  );
}
