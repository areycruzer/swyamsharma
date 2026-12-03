"use client";

import Image from "next/image";
import Link from "next/link";
import { m, useReducedMotion } from "motion/react";
import { CopyStatusIcon } from "@/components/showcase/copy-status-icon";
import { personalClientConfig } from "@/config/site-client";
import { socialsConfig } from "@/config/socials";
import { useCopy, type CopyStatus } from "@/lib/use-copy";
import { cn } from "@/lib/utils";
import Gmail from "@/public/stacks/gmail";

const EASE = [0.22, 1, 0.36, 1] as const;
const emailAddress = socialsConfig.find((social) => social.id === "email")!.handle;

const copyLabelOrder: CopyStatus[] = ["idle", "copied", "error"];

function CopyEmailButton() {
  const { status, copy } = useCopy();
  const reducedMotion = useReducedMotion();

  const handleCopy = () => copy(emailAddress);
  const labels: Record<CopyStatus, string> = {
    idle: "Copy email",
    copied: "Copied!",
    error: "Copy failed",
  };
  const activeIndex = copyLabelOrder.indexOf(status);

  return (
    <>
      <m.button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy email address ${emailAddress}`}
        whileTap={reducedMotion ? undefined : { scale: 0.95 }}
        transition={{ type: "spring", stiffness: 600, damping: 32 }}
        className="micro-transition inline-flex h-6 shrink-0 cursor-pointer items-center gap-1 rounded-md px-1.5 font-mono text-[10px] text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground/20"
      >
        <CopyStatusIcon
          status={status}
          className="size-3"
          idleIcon={<Gmail size="12" />}
        />
        {/* Every label shares one grid cell, so the pill keeps the width of
            the longest label and the row never shifts while they roll. */}
        <span aria-hidden="true" className="hidden overflow-hidden sm:grid">
          {copyLabelOrder.map((labelStatus, index) => {
            const isActive = labelStatus === status;
            const offset = index < activeIndex ? -10 : 10;

            return (
              <m.span
                key={labelStatus}
                className={cn(
                  "col-start-1 row-start-1 whitespace-nowrap",
                  labelStatus === "copied" && "text-success",
                  labelStatus === "error" && "text-destructive",
                )}
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  y: isActive || reducedMotion ? 0 : offset,
                }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { duration: 0.18, ease: EASE }
                }
              >
                {labels[labelStatus]}
              </m.span>
            );
          })}
        </span>
      </m.button>
      <span className="sr-only" aria-live="polite">
        {status === "idle" ? "" : labels[status]}
      </span>
    </>
  );
}

export function FooterContact() {
  return (
    <div className="flex items-center gap-2.5">
      <Image
        src={personalClientConfig.avatar.src}
        alt=""
        width={28}
        height={28}
        className="size-7 shrink-0 rounded-md object-cover"
      />
      <div className="relative min-w-0 flex-1">
        <Link href="/contact" target="_blank" rel="noopener noreferrer" prefetch={false} className="block truncate text-xs font-medium leading-tight tracking-tight text-foreground hover:underline">
          Contact {personalClientConfig.fullName}
        </Link>
        <a href={`mailto:${emailAddress}`} className="block truncate text-[11px] leading-tight text-muted-foreground hover:underline">
          {emailAddress}
        </a>
      </div>
      <CopyEmailButton />
    </div>
  );
}
