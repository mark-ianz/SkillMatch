import Link from "next/link";
import React from "react";
import LogoOnly from "./LogoOnly";
import TextLogo from "./TextLogo";
import { Roles } from "@/types/role.types";
import { Badge } from "../ui/badge";

export default function DynamicLogo({ role }: { role?: Roles }) {
  const text = {
    applicant: "For students",
    company: "For companies",
    admin: "Admin",
  };

  const textToDisplay = text[role?.toLowerCase() as keyof typeof text];

  return (
    <div className="flex min-w-0 items-center gap-3">
      <Link
        href={role === "Applicant" ? "/" : role === "Company" ? "/company" : "/"}
        aria-label="SkillMatch home"
        className="flex items-center gap-2 rounded-md font-sans text-2xl font-semibold transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <LogoOnly className="h-8 w-8" />
        <TextLogo className="text-2xl text-foreground" />
      </Link>
      {role && (
        <Badge
          variant="outline"
          className="m-0 hidden rounded-sm border-border text-[0.65rem] font-medium uppercase tracking-[0.08em] text-muted-foreground sm:inline-flex"
        >
          {textToDisplay}
        </Badge>
      )}
    </div>
  );
}
