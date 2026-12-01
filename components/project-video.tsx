"use client";

import { useState } from "react";

interface ProjectVideoProps {
  src: string;
  poster?: string;
  title: string;
  className?: string;
  autoPlay?: boolean;
  controls?: boolean;
}

export function ProjectVideo({ src, poster, title, className, autoPlay = false, controls = false }: ProjectVideoProps) {
  const [failedSource, setFailedSource] = useState<string>();
  if (failedSource === src) {
    return (
      <div className={`relative overflow-hidden ${className ?? ""}`}>
        {poster && <span className="absolute inset-0 bg-contain bg-center bg-no-repeat" style={{ backgroundImage: `url("${poster}")` }} />}
        {controls && <p role="status" className="absolute inset-x-0 bottom-0 bg-background/90 px-2 py-1 text-center text-xs text-foreground">Video unavailable.</p>}
      </div>
    );
  }

  return (
    <video
      src={src}
      poster={poster}
      aria-label={`${title} walkthrough`}
      autoPlay={autoPlay}
      controls={controls}
      loop={autoPlay && !controls}
      muted
      playsInline
      preload="none"
      onError={() => setFailedSource(src)}
      className={className}
    />
  );
}
