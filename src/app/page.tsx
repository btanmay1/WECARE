import Link from "next/link";
import { siteConfig } from "@/config/site";
import { aboutIntroText, hostInstitute } from "@/data/about";
import { themesData } from "@/data/themes";
import { speakersData } from "@/data/speakers";
import { committeeData } from "@/data/committee";
import { feesData } from "@/data/fees";
import { publicationPartnersData } from "@/data/publication";
import {
  confirmedSponsorsData,
  sponsorshipTiersData,
} from "@/data/sponsorship-tiers";
import { importantDatesData } from "@/data/important-dates";
import { downloadsData } from "@/data/downloads";
import Hero from "@/components/home/Hero";
import AboutSection from "@/components/home/AboutSection";
import Timeline from "@/components/home/Timeline";
import ThemeCard from "@/components/themes/ThemeCard";
import SpeakerCard from "@/components/speakers/SpeakerCard";
import CommitteeGrid from "@/components/committee/CommitteeGrid";
import RegistrationTable from "@/components/registration/RegistrationTable";
import PublicationCard from "@/components/program/PublicationCard";
import SponsorLogos from "@/components/sponsorship/SponsorLogos";
import DownloadCard from "@/components/gallery/DownloadCard";
import { CONTACT_DETAILS } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import SectionHeading from "@/components/shared/SectionHeading";

export default function Home() {
  const abstractOpen = importantDatesData.find(
    (d) => d.title === "Abstract Submission Opens",
  );
  const abstractClose = importantDatesData.find(
    (d) => d.title === "Abstract Submission Closes",
  );

  const conferenceDates = importantDatesData.find(
    (d) => d.title === "Conference Dates",
  );

  const eventJsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: siteConfig.conference.fullTitle,
    description: siteConfig.description,
    startDate: conferenceDates?.rawDate ?? siteConfig.conference.startDateTime,
    endDate: siteConfig.conference.endDate,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    image: [siteConfig.ogImage],
    url: siteConfig.url,
    location: {
      "@type": "Place",
      name: siteConfig.conference.venue,
      address: siteConfig.conference.hostLocation,
    },
    organizer: {
      "@type": "Organization",
      name: siteConfig.conference.host,
      url: siteConfig.links.tiet,
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />
      <Hero
        title={siteConfig.conference.fullTitle}
        intro={aboutIntroText}
        dates={siteConfig.conference.dates}
        venue={siteConfig.conference.venue}
      />

      <AboutSection
        intro={aboutIntroText}
        host={hostInstitute}
        viewMoreHref="/about"
        viewMoreLabel="View about →"
      />

      <section aria-label="Call for papers summary" className="bg-brand-background-alt">
        <div className="container mx-auto px-4 py-14 sm:px-6 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                title="Call For Papers"
                align="center"
                underline
                className="lg:text-left [&>div]:mx-0"
              />
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                <Link
                  href="/registration"
                  className="inline-flex items-center justify-center rounded-full bg-brand-sand hover:bg-brand-sand-dark text-white px-6 py-2.5 text-small font-semibold transition-colors shadow-sm"
                >
                  Registration is Open
                </Link>
                {abstractOpen ? (
                  <Badge variant="secondary">Opens: {abstractOpen.date}</Badge>
                ) : null}
                {abstractClose ? (
                  <Badge variant="secondary">Closes: {abstractClose.date}</Badge>
                ) : null}
              </div>
              <p className="mt-6 text-body-lg leading-relaxed text-brand-text-body text-center lg:text-left">
                WECARE 2027 invites original research and practice-focused work
                across water resources engineering, environment, circular
                economy, adaptation, resilience, and related themes.
              </p>
              <div className="mt-5 text-center lg:text-left">
                <Link
                  href="/call-for-papers"
                  className="font-semibold text-brand-primary hover:underline text-small"
                >
                  View submission details →
                </Link>
              </div>
            </div>

            <div>
              <SectionHeading
                title="Conference Themes / Tracks"
                align="center"
                underline
                className="lg:text-left [&>div]:mx-0"
              />
              <p className="mt-6 text-body-lg text-brand-text-body text-center lg:text-left">
                Papers are invited on a wide range of topics, including but not
                limited to:
              </p>
              <ul className="mt-4 space-y-2.5">
                {themesData.slice(0, 6).map((theme) => (
                  <li key={theme.id} className="flex items-start gap-3 text-body text-brand-text-body">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-secondary" />
                    <span>{theme.title}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                <Link
                  href="/themes"
                  className="font-semibold text-brand-primary hover:underline text-small"
                >
                  View all {themesData.length} themes →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Timeline
        items={importantDatesData}
        viewMoreHref="/dates"
        viewMoreLabel="View all dates →"
      />

      <section id="themes" aria-label="Conference themes" className="bg-brand-background">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <h2 className="text-h2 font-bold text-brand-text-heading">
                Conference Themes
              </h2>
              <p className="mt-3 text-body-lg text-brand-text-body">
                {themesData.length} focus tracks for interdisciplinary research.
              </p>
            </div>
            <Link
              href="/themes"
              className="text-brand-primary font-semibold hover:underline text-small"
            >
              View all themes →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {themesData.slice(0, 9).map((theme) => (
              <ThemeCard key={theme.id} theme={theme} />
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Speakers summary" className="bg-brand-background-alt">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <h2 className="text-h2 font-bold text-brand-text-heading">
                Speakers
              </h2>
              <p className="mt-3 text-body-lg text-brand-text-body">
                Keynote and invited talks (to be updated as confirmations finalize).
              </p>
            </div>
            <Link
              href="/speakers"
              className="text-brand-primary font-semibold hover:underline text-small"
            >
              View all speakers →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {speakersData.slice(0, 3).map((speaker) => (
              <SpeakerCard key={speaker.id} speaker={speaker} />
            ))}
          </div>
        </div>
      </section>

      <CommitteeGrid
        groups={committeeData}
        heading="Committee"
        viewMoreHref="/committee"
        viewMoreLabel="View full committee →"
      />

      <section id="registration" aria-label="Registration fees summary" className="bg-brand-background">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <h2 className="text-h2 font-bold text-brand-text-heading">
                Registration
              </h2>
              <p className="mt-3 text-body-lg text-brand-text-body">
                Early-bird and regular fees for academicians, industry professionals,
                students, and international delegates.
              </p>
            </div>
            <Link
              href="/registration"
              className="text-brand-primary font-semibold hover:underline text-small"
            >
              View registration policy →
            </Link>
          </div>
          <div className="mt-10">
            <RegistrationTable fees={feesData} />
          </div>
        </div>
      </section>

      <section aria-label="Publication partners summary" className="bg-brand-background-alt">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <h2 className="text-h2 font-bold text-brand-text-heading">
                Publication
              </h2>
              <p className="mt-3 text-body-lg text-brand-text-body">
                Proceedings/journal partner details and indexing (TODO-safe).
              </p>
            </div>
            <Link
              href="/publication"
              className="text-brand-primary font-semibold hover:underline text-small"
            >
              View publication options →
            </Link>
          </div>
          <div className="mt-10">
            <PublicationCard partners={publicationPartnersData} />
          </div>
        </div>
      </section>

      <section id="sponsors" aria-label="Sponsorship summary" className="bg-brand-background">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <h2 className="text-h2 font-bold text-brand-text-heading">
                Sponsorship
              </h2>
              <p className="mt-3 text-body-lg text-brand-text-body">
                Sponsorship tiers and confirmed logos.
              </p>
            </div>
            <Link
              href="/sponsors"
              className="text-brand-primary font-semibold hover:underline text-small"
            >
              View sponsorship tiers →
            </Link>
          </div>
          <div className="mt-10">
            <SponsorLogos
              tiers={sponsorshipTiersData}
              confirmedSponsors={confirmedSponsorsData}
            />
          </div>
        </div>
      </section>

      <section aria-label="Venue summary" className="bg-brand-background-alt">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <h2 className="text-h2 font-bold text-brand-text-heading">
                Venue & Travel
              </h2>
              <p className="mt-3 text-body-lg text-brand-text-body leading-relaxed">
                {siteConfig.conference.venue}
              </p>
              <p className="mt-3 text-body text-brand-text-body">
                Address: {CONTACT_DETAILS.address}
              </p>
            </div>
            <Link
              href="/venue"
              className="inline-flex items-center justify-center rounded-lg bg-brand-primary text-white px-5 py-2 text-small font-semibold hover:bg-brand-primary/90 transition-colors"
            >
              View travel details →
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="Downloads summary" className="bg-brand-background">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <h2 className="text-h2 font-bold text-brand-text-heading">
                Downloads
              </h2>
              <p className="mt-3 text-body-lg text-brand-text-body">
                Brochure, templates, and declaration forms.
              </p>
            </div>
            <Link
              href="/downloads"
              className="text-brand-primary font-semibold hover:underline text-small"
            >
              View all downloads →
            </Link>
          </div>
          <div className="mt-10">
            <DownloadCard items={downloadsData.slice(0, 3)} />
          </div>
        </div>
      </section>

      <section aria-label="Contact summary" className="bg-brand-background-alt">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <h2 className="text-h2 font-bold text-brand-text-heading">
                Contact
              </h2>
              <p className="mt-3 text-body-lg text-brand-text-body leading-relaxed">
                For queries on submissions, registration, and participation, contact
                the conference secretariat.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <p className="text-small font-semibold text-brand-primary">
                    Email
                  </p>
                  <p className="mt-2 text-body text-brand-text-body">
                    {CONTACT_DETAILS.email}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <p className="text-small font-semibold text-brand-primary">
                    Phone
                  </p>
                  <p className="mt-2 text-body text-brand-text-body">
                    {CONTACT_DETAILS.phone}
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center rounded-lg bg-brand-primary text-white px-5 py-2 text-small font-semibold hover:bg-brand-primary/90 transition-colors"
                >
                  Open contact form →
                </Link>
                <p className="mt-3 text-xs text-slate-500">
                  Use the dedicated contact page for the full form and embedded map.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
