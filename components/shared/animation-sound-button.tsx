"use client";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Volume2, VolumeX } from "scribbles-icons";
import { useSyncExternalStore } from "react";
import styles from "./site-header.module.css";

type AnimationAudio = { readonly enabled: boolean; toggle: () => void };
type AnimationWindow = Window & { headerAnimationAudio?: AnimationAudio };

function getFrame() {
  return document.querySelector<HTMLIFrameElement>("#header-animation");
}

function getAudio() {
  const frame = getFrame();
  if (frame?.contentDocument) {
    return (frame.contentWindow as AnimationWindow | null)?.headerAnimationAudio;
  }
}

function subscribe(onChange: () => void) {
  function receiveMessage(event: MessageEvent) {
    if (
      event.origin === window.location.origin &&
      event.source === getFrame()?.contentWindow &&
      event.data === "header-animation-audio-changed"
    ) {
      onChange();
    }
  }

  window.addEventListener("message", receiveMessage);
  return () => window.removeEventListener("message", receiveMessage);
}

export function AnimationSoundButton() {
  const enabled = useSyncExternalStore(subscribe, () => getAudio()?.enabled ?? null, () => null);
  const Icon = enabled ? Volume2 : VolumeX;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          aria-label="Animation sound"
          aria-pressed={enabled === true}
          disabled={enabled === null}
          className={`${styles.utility} cursor-pointer disabled:cursor-default disabled:opacity-50`}
          // Resume Web Audio in the same user gesture as this click.
          onClick={() => getAudio()?.toggle()}
        >
          <span className={styles.utilityFace}>
            <Icon aria-hidden="true" weight="bold" className="size-[14.4px]" />
          </span>
        </button>
      </TooltipTrigger>
      <TooltipContent>{enabled ? "Mute animation" : "Unmute animation"}</TooltipContent>
    </Tooltip>
  );
}
