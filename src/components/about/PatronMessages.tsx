import React from "react";
import Image from "next/image";
import AnimatedCard from "@/components/shared/AnimatedCard";
import SectionHeading from "@/components/shared/SectionHeading";
import type { PatronMessage } from "@/data/messages";

export interface PatronMessagesProps {
  messages: PatronMessage[];
}

/**
 * PatronMessages renders signed welcome letters from the conference
 * Patrons/Director, following the "Message from…" front-matter pattern
 * used in Thapar conference proceedings (e.g. THEC 2025): portrait,
 * name/title/affiliation, a short signed letter, closing signature.
 */
export default function PatronMessages({ messages }: PatronMessagesProps) {
  if (!messages.length) return null;

  return (
    <section
      id="messages"
      aria-label="Messages from the patrons"
      className="bg-brand-background-alt"
    >
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
        <SectionHeading
          eyebrow="Welcome"
          title="Messages from the Patrons"
          description="Welcome notes from WECARE 2027's institutional leadership."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {messages.map((m) => (
            <AnimatedCard
              key={m.id}
              className="flex flex-col gap-4 p-6 bg-white dark:bg-slate-900 border border-wecare-600/10 dark:border-white/10 rounded-2xl shadow-sm hover:shadow-md hover:border-wecare-400/30 transition-all duration-300 sm:flex-row sm:gap-6"
            >
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-white dark:border-white/10 mx-auto sm:mx-0">
                <Image
                  src={m.image ?? "/images/committee/placeholder.svg"}
                  alt={`Portrait of ${m.name}`}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </div>
              <div className="flex-1">
                <p className="text-body leading-relaxed text-brand-text-body whitespace-pre-line">
                  {m.message}
                </p>
                <div className="mt-4 border-t border-slate-100 pt-3 dark:border-white/10">
                  <p className="text-body font-bold text-brand-text-heading">
                    {m.name}
                  </p>
                  <p className="text-small text-brand-primary font-semibold">
                    {m.title}
                  </p>
                  <p className="text-small text-brand-text-body">
                    {m.affiliation}
                  </p>
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
