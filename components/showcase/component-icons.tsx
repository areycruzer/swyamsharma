import type { ComponentType, CSSProperties, ReactNode, SVGProps } from "react";
import type { SiteNavigationItem } from "@/config/types";
import { cn } from "@/lib/utils";

interface ComponentIconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
}

export interface PaperCutIconProps extends ComponentIconProps {
  silhouette: string;
  accent?: string;
  tilt?: number;
  children: ReactNode;
}

export function PaperCutIcon({
  size = 64,
  color = "currentColor",
  accent = "var(--ichigo-orange, #f6832e)",
  silhouette,
  tilt = -7,
  children,
  style,
  className,
  ...props
}: PaperCutIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      color={color}
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
      className={cn(
        "[--cutout-paper:var(--background)] dark:[--cutout-paper:var(--foreground)] dark:[--cutout-ink:var(--background)]",
        className,
      )}
      style={
        {
          "--cutout-accent": accent,
          "--cutout-wash": `color-mix(in oklch, ${accent} 18%, var(--cutout-paper))`,
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      <g
        transform={`rotate(${tilt} 32 32)`}
        color="var(--cutout-ink, currentColor)"
        stroke="currentColor"
      >
        <path
          d={silhouette}
          transform="translate(1 2)"
          fill="var(--foreground)"
          stroke="var(--foreground)"
          strokeWidth="10"
          opacity="0.1"
        />
        <path
          d={silhouette}
          fill="var(--cutout-paper)"
          stroke="var(--cutout-paper)"
          strokeWidth="9"
        />
        <path d={silhouette} fill="var(--cutout-wash)" />
        {children}
      </g>
    </svg>
  );
}

export function PrintDots({ x, y }: { x: number; y: number }) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      fill="currentColor"
      stroke="none"
      opacity="0.35"
    >
      <circle r="0.8" />
      <circle cx="4" r="0.8" />
      <circle cx="8" r="0.8" />
      <circle cx="2" cy="3.5" r="0.8" />
      <circle cx="6" cy="3.5" r="0.8" />
      <circle cy="7" r="0.8" />
      <circle cx="4" cy="7" r="0.8" />
      <circle cx="8" cy="7" r="0.8" />
    </g>
  );
}

const ORANGE = "var(--ichigo-orange, #f6832e)";

/** Home: angular house cut by a crescent + orange notch */
function NavHomeIcon({ size = 20, className, ...props }: ComponentIconProps) {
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
      className={cn("size-4 shrink-0", className)}
      {...props}
    >
      <path d="M3 11L12 3.5L21 11V20.5H14.5V15H9.5V20.5H3V11Z" />
      <path d="M6.5 14.5C10.5 13 14.5 10 17.5 6.5" stroke={ORANGE} strokeWidth="2" />
    </svg>
  );
}

/** Projects: overlapping manga panels sliced by a diagonal Zangetsu slash */
function NavProjectsIcon({ size = 20, className, ...props }: ComponentIconProps) {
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
      className={cn("size-4 shrink-0", className)}
      {...props}
    >
      <rect x="3" y="4" width="12" height="10" />
      <path d="M15 9H21V20H9V14" />
      <path d="M4 20L20 4" stroke={ORANGE} strokeWidth="2.2" />
    </svg>
  );
}

/** Résumé: folded document with a clean diagonal cut edge + orange seal */
function NavResumeIcon({ size = 20, className, ...props }: ComponentIconProps) {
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
      className={cn("size-4 shrink-0", className)}
      {...props}
    >
      <path d="M5 3H14.5L19 7.5V21H5V3Z" />
      <path d="M14 3V8H19" />
      <path d="M8.5 12H15.5M8.5 16H13" />
      <rect x="14.5" y="15" width="2.5" height="2.5" fill={ORANGE} stroke="none" />
    </svg>
  );
}

/** Contact: angular envelope with an S-cut orange seal */
function NavContactIcon({ size = 20, className, ...props }: ComponentIconProps) {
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
      className={cn("size-4 shrink-0", className)}
      {...props}
    >
      <rect x="3" y="5" width="18" height="14" />
      <path d="M3.5 6L12 13L20.5 6" />
      <polygon points="12,11 14.2,13.2 12,15.4 9.8,13.2" fill={ORANGE} stroke="none" />
    </svg>
  );
}

const navigationIcons: Record<
  SiteNavigationItem["icon"],
  ComponentType<ComponentIconProps>
> = {
  home: NavHomeIcon,
  stack: NavProjectsIcon,
  testimonial: NavResumeIcon,
  sparkles: NavContactIcon,
};

export function getNavigationIcon(name: SiteNavigationItem["icon"]) {
  return navigationIcons[name];
}
