import React from "react";
import { cn } from "@/lib/utils";
import LogoMark from "./brand/LogoMark";
import Wordmark from "./brand/Wordmark";

/** Full lockup: mark + wordmark. */
export default function LogoSkillMatch({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)} role="img" aria-label="SkillMatch">
      <LogoMark className="size-10" />
      <Wordmark className="text-[1.75rem]" />
    </span>
  );
}
