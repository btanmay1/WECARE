import PageHero from "@/components/shared/PageHero";
import ContactForm, { type ContactDetailsProps } from "@/components/contact/ContactForm";
import { CONTACT_DETAILS } from "@/lib/constants";
import { constructMetadata } from "@/lib/seo";

/**
 * Contact page with form and embedded map.
 */
export const metadata = constructMetadata({
  title: "Contact",
  description: "Contact the WECARE 2027 secretariat via the contact form or map.",
});

export default function ContactPage() {
  const details: ContactDetailsProps = CONTACT_DETAILS;
  return (
    <div>
      <PageHero
        title="Contact"
        description="Send a message to the conference secretariat."
      />
      <ContactForm contactDetails={details} />
    </div>
  );
}

