import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import AnimatedCard from "@/components/shared/AnimatedCard";
import type { Speaker } from "@/types/speaker";

export interface SpeakerCardProps {
  speaker: Speaker;
}

function speakerBadgeLabel(type: Speaker["type"]): string {
  return type === "keynote" ? "Keynote" : "Invited";
}

/**
 * SpeakerCard renders a speaker summary inside a grid.
 */
export default function SpeakerCard({ speaker }: SpeakerCardProps) {
  const imageSrc = speaker.image ?? "/images/speakers/placeholder.svg";
  return (
    <AnimatedCard className="p-6 bg-white dark:bg-slate-900 border border-wecare-600/10 dark:border-white/10 rounded-2xl shadow-sm hover:shadow-md hover:border-wecare-400/30 transition-all duration-300">
      <Link href={`/speakers/${speaker.slug}`} className="block">
        <div className="flex items-start justify-between gap-4">
          <Badge variant="secondary">{speakerBadgeLabel(speaker.type)}</Badge>
        </div>
        <div className="relative mt-4 h-48 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <Image
            src={imageSrc}
            alt={`Portrait of ${speaker.name}`}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 25vw, 50vw"
          />
        </div>
        <h3 className="mt-5 text-h4 font-bold text-brand-text-heading">
          {speaker.name}
        </h3>
        <p className="mt-2 text-small font-semibold text-brand-primary">
          {speaker.designation}
        </p>
        <p className="mt-1 text-body text-brand-text-body leading-relaxed">
          {speaker.affiliation}
        </p>
        {speaker.talkTitle ? (
          <p className="mt-4 text-body text-brand-text-body">
            <span className="font-semibold">Talk:</span> {speaker.talkTitle}
          </p>
        ) : null}
      </Link>
    </AnimatedCard>
  );
}

