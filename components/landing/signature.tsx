import {
  m,
  useAnimation,
  useReducedMotion,
  type ViewportOptions,
} from "motion/react";

interface SignatureProps {
  className?: string;
  controls?: ReturnType<typeof useAnimation>;
  viewport?: ViewportOptions;
}

export function Signature({ className, controls, viewport }: SignatureProps) {
  const reducedMotion = useReducedMotion();

  return (
    <svg
      width="115"
      height="63"
      viewBox="0 0 115 63"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <m.path
        d="M26 20C34 6 13 13 10 24C8 33 24 27 21 40C20 49 7 53 4 46C2 40 13 36 26 35C30 34 32 32 34 29C29 37 21 47 26 45C30 44 36 35 37 31C33 39 30 45 34 44C38 43 44 33 45 31C40 38 40 44 43 43C48 42 52 34 53 30C47 42 44 53 40 54C35 55 44 43 57 36C64 31 68 29 69 31C71 34 62 43 59 42C55 40 63 31 70 31C67 36 63 43 67 41C72 39 76 33 79 29L73 42C77 37 83 31 85 31C86 33 81 39 80 41C85 35 92 29 93 30C95 32 86 41 90 41C94 41 100 36 109 33M22 55C46 47 70 44 106 44"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0.8 }}
        animate={controls}
        whileInView={
          !controls && !reducedMotion
            ? { pathLength: 1, opacity: 1 }
            : undefined
        }
        className="no-js-visible signature-path"
        viewport={{ once: true, amount: 0.2, ...viewport }}
        transition={
          reducedMotion ? { duration: 0 } : { duration: 2, ease: "easeInOut" }
        }
      />
    </svg>
  );
}
