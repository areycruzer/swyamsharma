import type { ReactNode, SVGProps } from "react";

export type SiteIconProps = SVGProps<SVGSVGElement> & {
  size?: number | string;
};

const ORANGE = "var(--ichigo-orange, #f6832e)";

/**
 * Shared Ink & Crescent SVG icon wrapper:
 * Bold silhouette, angled terminals, sharp interior ink cut, restrained orange notch.
 */
function createMangaIcon(renderPaths: () => ReactNode) {
  return function MangaIcon({ size = 24, ...props }: SiteIconProps) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="square"
        strokeLinejoin="miter"
        aria-hidden="true"
        focusable="false"
        {...props}
      >
        {renderPaths()}
      </svg>
    );
  };
}

// Core shell + home page icons
export const ArrowBigDown = createMangaIcon(() => (
  <>
    <path d="M9 4H15V12H19.5L12 20L4.5 12H9V4Z" />
    <path d="M10.5 7.5L13.5 10.5" stroke={ORANGE} />
  </>
));

export const ArrowBigUp = createMangaIcon(() => (
  <>
    <path d="M9 20H15V12H19.5L12 4L4.5 12H9V20Z" />
    <path d="M10.5 16.5L13.5 13.5" stroke={ORANGE} />
  </>
));

export const ArrowUpRight = createMangaIcon(() => (
  <>
    <path d="M6 18L15 9" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M10 6.5H17.5V14L10 6.5Z" fill="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    <circle cx="5.6" cy="18.4" r="1.3" fill={ORANGE} stroke="none" />
  </>
));

export const ArrowUpRightCircle = ArrowUpRight;

export const BookmarkCheckIcon = createMangaIcon(() => (
  <>
    <path d="M6 3H18V21L12 16.5L6 21V3Z" />
    <path d="M9.5 10L11.5 12L15 8" stroke={ORANGE} />
  </>
));

export const Copy = createMangaIcon(() => (
  <>
    <rect x="9" y="9" width="11" height="11" />
    <path d="M15 9V4H4V15H9" />
    <path d="M13 13L17 17" stroke={ORANGE} strokeWidth="1.8" />
  </>
));

export const Message = createMangaIcon(() => (
  <>
    <path d="M4 5H20V16H10L5 20V16H4V5Z" />
    <path d="M8 10.5H16" stroke={ORANGE} />
  </>
));

export const Moon = createMangaIcon(() => (
  <>
    <path
      d="M18.5 14.5A7.5 7.5 0 0 1 9.5 5.5A7.5 7.5 0 1 0 18.5 14.5Z"
      fill="currentColor"
      fillOpacity="0.14"
    />
    <path d="M15.5 6.5L18.5 3.5" stroke={ORANGE} strokeWidth="2.2" />
  </>
));

export const Plus = createMangaIcon(() => (
  <>
    <path d="M12 5V19M5 12H19" />
    <rect x="10.9" y="10.9" width="2.2" height="2.2" fill={ORANGE} stroke="none" />
  </>
));

export const Search = createMangaIcon(() => (
  <>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="M15.5 15.5L20.5 20.5" strokeWidth="2.5" />
    <path d="M17.5 17.5L19.2 19.2" stroke={ORANGE} strokeWidth="2.2" />
  </>
));

export const Star = createMangaIcon(() => (
  <>
    <polygon points="12,3 14.8,9 21,9.6 16.3,13.9 17.7,20.2 12,16.9 6.3,20.2 7.7,13.9 3,9.6 9.2,9" />
    <circle cx="12" cy="12" r="1.4" fill={ORANGE} stroke="none" />
  </>
));

export const Sun = createMangaIcon(() => (
  <>
    <polygon points="12,7 17,12 12,17 7,12" />
    <path d="M12 2.5V4.5M12 19.5V21.5M2.5 12H4.5M19.5 12H21.5M5.3 5.3L6.8 6.8M17.2 17.2L18.7 18.7M18.7 5.3L17.2 6.8M6.8 17.2L5.3 18.7" />
    <rect x="10.8" y="10.8" width="2.4" height="2.4" fill={ORANGE} stroke="none" />
  </>
));

export const TrendingDown = createMangaIcon(() => (
  <>
    <path d="M3.5 7.5L10 14L14 10L20.5 16.5" />
    <path d="M15.5 16.5H20.5V11.5" stroke={ORANGE} />
  </>
));

export const TrendingUp = createMangaIcon(() => (
  <>
    <path d="M3.5 16.5L10 10L14 14L20.5 7.5" />
    <path d="M15.5 7.5H20.5V12.5" stroke={ORANGE} />
  </>
));

const SPEAKER_PATH = "M3 9H6L11 5V19L6 15H3Z";

export const VolumeOn = createMangaIcon(() => (
  <>
    <path d={SPEAKER_PATH} />
    <path d="M15 9Q18 12 15 15" />
    <path d="M18.5 6Q24 12 18.5 18" stroke={ORANGE} />
  </>
));

export const VolumeOff = createMangaIcon(() => (
  <>
    <path d={SPEAKER_PATH} />
    <path d="M15 9L21 15M21 9L15 15" stroke={ORANGE} />
  </>
));

export const X = createMangaIcon(() => (
  <>
    <path d="M6 6L18 18" />
    <path d="M18 6L6 18" />
    <rect x="10.9" y="10.9" width="2.2" height="2.2" fill={ORANGE} stroke="none" />
  </>
));

// Sponsor + claim route icons
export const Armchair = createMangaIcon(() => (
  <>
    <path d="M5 11V6H19V11" />
    <path d="M3 11H6V17H18V11H21V17H3V11Z" />
    <path d="M6 17V20M18 17V20" />
    <path d="M9 9H15" stroke={ORANGE} />
  </>
));

export const ArrowRight = createMangaIcon(() => (
  <>
    <path d="M4.5 12H19" />
    <path d="M13.5 6.5L19.5 12L13.5 17.5" />
    <rect x="4" y="10.9" width="2.2" height="2.2" fill={ORANGE} stroke="none" />
  </>
));

export const ArrowRightIcon = ArrowRight;

export const Check = createMangaIcon(() => (
  <>
    <path d="M4.5 12.5L9.5 17.5L19.5 6.5" />
    <path d="M16.5 9.8L19.5 6.5" stroke={ORANGE} />
  </>
));

export const CircleAlert = createMangaIcon(() => (
  <>
    <polygon points="12,3 21,12 12,21 3,12" />
    <path d="M12 8V12.5" />
    <rect x="10.9" y="15" width="2.2" height="2.2" fill={ORANGE} stroke="none" />
  </>
));

export const Coffee = createMangaIcon(() => (
  <>
    <path d="M4 9H16V16.5L13.5 19H6.5L4 16.5V9Z" />
    <path d="M16 10.5H19.5V14.5H16" />
    <path d="M7.5 4.5L9 6.5M12 4.5L13.5 6.5" stroke={ORANGE} />
  </>
));

export const FlaskConical = createMangaIcon(() => (
  <>
    <path d="M9 3H15M10 3V9L4.5 19.5H19.5L14 9V3" />
    <path d="M7.5 15H16.5" stroke={ORANGE} />
  </>
));

export const HandHeart = createMangaIcon(() => (
  <>
    <path d="M3 16H14L19 13.5V16.5L14 19.5H3V16Z" />
    <polygon points="12,4.5 15,7.5 12,11 9,7.5" stroke={ORANGE} />
  </>
));

export const Heart = createMangaIcon(() => (
  <>
    <path d="M12 20L4 12V7.5L7.5 4.5L12 8.5L16.5 4.5L20 7.5V12L12 20Z" />
    <path d="M9 11L15 7" stroke={ORANGE} strokeWidth="1.8" />
  </>
));

export const Loader2 = createMangaIcon(() => (
  <>
    <path d="M12 3A9 9 0 1 1 5.6 5.6" />
    <path d="M12 3A9 9 0 0 1 20 8" stroke={ORANGE} />
  </>
));

export const LockKeyhole = createMangaIcon(() => (
  <>
    <rect x="5" y="10" width="14" height="10" />
    <path d="M8 10V6.5L10.5 4H13.5L16 6.5V10" />
    <rect x="10.9" y="13.5" width="2.2" height="3.2" fill={ORANGE} stroke="none" />
  </>
));

export const PartyPopper = createMangaIcon(() => (
  <>
    <path d="M4 20L9 9L15 15L4 20Z" />
    <path d="M14 5L16 3M19 10L21 8M16 10L19 5" stroke={ORANGE} />
  </>
));

export const PenLine = createMangaIcon(() => (
  <>
    <path d="M4 20H20" />
    <path d="M14.5 4.5L19.5 9.5L9.5 19.5H4.5V14.5L14.5 4.5Z" />
    <path d="M12.5 6.5L17.5 11.5" stroke={ORANGE} />
  </>
));

export const Receipt = createMangaIcon(() => (
  <>
    <path d="M5 3H19V21L16.5 19L14 21L12 19L10 21L7.5 19L5 21V3Z" />
    <path d="M8.5 8H15.5M8.5 12H13.5" />
    <rect x="14" y="14.5" width="2" height="2" fill={ORANGE} stroke="none" />
  </>
));

export const Sparkles = createMangaIcon(() => (
  <>
    <polygon points="12,3 14,10 21,12 14,14 12,21 10,14 3,12 10,10" />
    <polygon points="18.5,3 19.5,5.5 22,6.5 19.5,7.5 18.5,10 17.5,7.5 15,6.5 17.5,5.5" fill={ORANGE} stroke="none" />
  </>
));

export const Upload = createMangaIcon(() => (
  <>
    <path d="M4 17V20H20V17" />
    <path d="M12 15V4.5" />
    <path d="M7.5 9L12 4.5L16.5 9" stroke={ORANGE} />
  </>
));

// Components showcase, command palette, and error boundary icons
export const ArrowLeft = createMangaIcon(() => (
  <>
    <path d="M19.5 12H5" />
    <path d="M10.5 6.5L4.5 12L10.5 17.5" />
    <rect x="17.8" y="10.9" width="2.2" height="2.2" fill={ORANGE} stroke="none" />
  </>
));

export const ChevronDown = createMangaIcon(() => (
  <>
    <path d="M6 9L12 15L18 9" />
    <rect x="10.9" y="14.5" width="2.2" height="2" fill={ORANGE} stroke="none" />
  </>
));

export const Code = createMangaIcon(() => (
  <>
    <path d="M8.5 7L3.5 12L8.5 17" />
    <path d="M15.5 7L20.5 12L15.5 17" />
    <path d="M10.5 16L13.5 8" stroke={ORANGE} />
  </>
));

export const CodeXml = Code;

export const Contrast = createMangaIcon(() => (
  <>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 3.5V20.5A8.5 8.5 0 0 0 12 3.5Z" fill="currentColor" />
    <path d="M6 18L18 6" stroke={ORANGE} strokeWidth="1.8" />
  </>
));

export const FolderOpen = createMangaIcon(() => (
  <>
    <path d="M3 6H9.5L12 8.5H21V19H3V6Z" />
    <path d="M6 15L18 11" stroke={ORANGE} />
  </>
));

export const HeartHandshake = createMangaIcon(() => (
  <>
    <path d="M12 20L4 12V7.5L7.5 4.5L12 8.5L16.5 4.5L20 7.5V12L12 20Z" />
    <path d="M8.5 12H15.5" stroke={ORANGE} />
  </>
));

export const Home = createMangaIcon(() => (
  <>
    <path d="M3 11L12 3.5L21 11V20.5H14.5V15H9.5V20.5H3V11Z" />
    <path d="M6.5 14.5C10.5 13 14.5 10 17.5 6.5" stroke={ORANGE} strokeWidth="2" />
  </>
));

export const ImagePlus = createMangaIcon(() => (
  <>
    <rect x="3" y="5" width="15" height="14" />
    <path d="M4 16L9 11L13 15L15.5 12.5L18 15" />
    <path d="M19 3V8M16.5 5.5H21.5" stroke={ORANGE} />
  </>
));

export const Layers = createMangaIcon(() => (
  <>
    <polygon points="12,3.5 21,8 12,12.5 3,8" />
    <path d="M3 12.5L12 17L21 12.5" />
    <path d="M3 16.5L12 21L21 16.5" stroke={ORANGE} />
  </>
));

export const Link = createMangaIcon(() => (
  <>
    <path d="M10 14L14 10" stroke={ORANGE} />
    <path d="M8 16L5.5 18.5L3.5 16.5L8 12L10 14" />
    <path d="M16 8L18.5 5.5L20.5 7.5L16 12L14 10" />
  </>
));

export const MessageSquareQuote = createMangaIcon(() => (
  <>
    <path d="M4 4H20V16H10L5 20V16H4V4Z" />
    <path d="M9 8.5V12M14 8.5V12" stroke={ORANGE} strokeWidth="2.3" />
  </>
));

export const Monitor = createMangaIcon(() => (
  <>
    <rect x="3" y="4" width="18" height="12" />
    <path d="M8 20H16M12 16V20" />
    <path d="M6 13L11 8" stroke={ORANGE} strokeWidth="1.8" />
  </>
));

export const RotateCcw = createMangaIcon(() => (
  <>
    <path d="M4 8V4H8" stroke={ORANGE} />
    <path d="M4.8 8A8 8 0 1 1 5.5 16.5" />
  </>
));

export const Send = createMangaIcon(() => (
  <>
    <polygon points="3,11.5 21,3.5 14.5,20.5 11.5,13.5" />
    <path d="M11.5 13.5L21 3.5" stroke={ORANGE} />
  </>
));

export const ShieldCheck = createMangaIcon(() => (
  <>
    <path d="M12 3L20 6V12.5C20 16.8 16.5 19.6 12 21C7.5 19.6 4 16.8 4 12.5V6L12 3Z" />
    <path d="M8.8 12.2L11.2 14.6L15.8 9.6" stroke={ORANGE} />
  </>
));

export const Sparkle = Sparkles;

export const Terminal = createMangaIcon(() => (
  <>
    <rect x="3" y="4" width="18" height="16" />
    <path d="M7 9.5L10.5 12L7 14.5" stroke={ORANGE} />
    <path d="M12.5 14.5H17" />
  </>
));

export const Play = createMangaIcon(() => (
  <>
    <polygon points="7,5 19,12 7,19" />
    <path d="M7 9.5L12.5 12" stroke={ORANGE} />
  </>
));
