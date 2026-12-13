import type { SVGProps } from "react";
import { cn } from "@/lib/utils";
import styles from "./logo.module.css";

export interface LogoProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
}

/**
 * Angular S monogram sliced by a Zangetsu crescent with an Ichigo orange notch.
 */
export function Logo({ size = 20, className, ...props }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", styles.logo, className)}
      {...props}
    >
      <rect
        x="3"
        y="3"
        width="34"
        height="34"
        rx="7"
        fill="currentColor"
        className="text-foreground"
      />
      <path
        d="M28 11H15.5L12 15.5V19L24.5 21.5L27 24.5L23.5 29H12"
        stroke="var(--background)"
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M7 29.5C15.5 26 24.5 18.5 33 9.5"
        stroke="var(--ichigo-orange, #f6832e)"
        strokeWidth="2.6"
        strokeLinecap="square"
      />
      <polygon points="31,29 35,25 35,31" fill="var(--ichigo-orange, #f6832e)" />
    </svg>
  );
}

export default Logo;
