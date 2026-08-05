import React from "react";
import AnimatedCard from "@/components/shared/AnimatedCard";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import type { CommitteeGroup } from "@/types/committee";
import SectionHeading from "@/components/shared/SectionHeading";
import Link from "next/link";
import Image from "next/image";
import { Mail } from "lucide-react";

export interface CommitteeGridProps {
  /** Committee groups to render as tabbed sections. */
  groups: CommitteeGroup[];
  /** Optional heading text. */
  heading?: string;
  /** Optional view-more link to the full Committee route. */
  viewMoreHref?: string;
  /** Optional view-more link label. */
  viewMoreLabel?: string;
}

/**
 * CommitteeGrid renders committee members organized by group categories.
 */
export default function CommitteeGrid({
  groups,
  heading = "Committee",
  viewMoreHref,
  viewMoreLabel,
}: CommitteeGridProps) {
  const tabs = groups;
  const defaultValue = tabs[0]?.category ?? "patrons";

  return (
    <section id="committee" aria-label="Conference committee" className="bg-brand-background-alt">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <SectionHeading
            eyebrow="Committees"
            title={heading}
            description="Patrons, organizing, advisory, and technical committee members."
          />
          {viewMoreHref ? (
            <Link
              href={viewMoreHref}
              className="text-brand-primary font-semibold hover:underline text-small"
            >
              {viewMoreLabel ?? "View more →"}
            </Link>
          ) : null}
        </div>

        <div className="mt-10">
          <Tabs defaultValue={defaultValue}>
            <TabsList className="flex flex-wrap h-auto p-1">
              {tabs.map((g) => (
                <TabsTrigger key={g.category} value={g.category}>
                  {g.title}
                </TabsTrigger>
              ))}
            </TabsList>
            {tabs.map((g) => (
              <TabsContent key={g.category} value={g.category}>
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {g.members.map((m) => (
                    <AnimatedCard
                      key={m.id}
                      className="p-5 bg-white dark:bg-slate-900 border border-wecare-600/10 dark:border-white/10 rounded-2xl shadow-sm hover:shadow-md hover:border-wecare-400/30 transition-all duration-300"
                    >
                      <div className="relative h-32 w-32 mx-auto overflow-hidden rounded-full border border-slate-200 bg-white dark:border-white/10">
                        <Image
                          src={m.image ?? "/images/committee/placeholder.svg"}
                          alt={`Portrait of ${m.name}`}
                          fill
                          className="object-cover"
                          sizes="128px"
                        />
                      </div>
                      <h3 className="mt-4 text-h4 font-bold text-brand-text-heading text-base leading-snug text-center">
                        {m.name}
                      </h3>
                      <p className="mt-2 text-small font-semibold text-brand-primary text-center">
                        {m.role ? `${m.role}` : m.designation}
                      </p>
                      <p className="mt-1 text-body text-brand-text-body leading-relaxed text-center">
                        {m.affiliation}
                      </p>
                      <p className="mt-2 text-small text-brand-text-body text-center">
                        {m.designation}
                      </p>
                      {m.bio && (
                        <p className="mt-3 text-xs text-brand-text-body/80 text-center leading-relaxed line-clamp-4">
                          {m.bio}
                        </p>
                      )}
                      {m.email && (
                        <div className="mt-3 pt-3 border-t border-slate-100 dark:border-white/10 flex justify-center">
                          <a
                            href={`mailto:${m.email}`}
                            className="inline-flex items-center gap-1.5 text-xs text-brand-primary hover:text-brand-secondary font-semibold transition-colors"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>{m.email}</span>
                          </a>
                        </div>
                      )}
                    </AnimatedCard>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
}

