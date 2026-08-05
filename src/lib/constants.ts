import { siteConfig } from "@/config/site";

export const CONTACT_DETAILS = {
  address: "Department of Civil Engineering, Thapar Institute of Engineering and Technology (TIET), P.O. Box 32, Bhadson Road, Patiala, Punjab – 147004, India",
  email: siteConfig.conference.contactEmail,
  phone: siteConfig.conference.contactPhone,
  googleMapsEmbed:
    '<iframe src="https://www.google.com/maps?q=Thapar+Institute+of+Engineering+and+Technology,+Bhadson+Road,+Patiala,+Punjab+147004&output=embed" width="100%" height="420" style="border:0;" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map showing Thapar Institute of Engineering and Technology, Patiala"></iframe>',
};

export const SUBMISSION_DETAILS = {
  system: siteConfig.conference.submissionSystem,
  url: siteConfig.conference.submissionUrl,
  instructions: [
    "TODO: Add official abstract submission instructions from the organizing committee.",
    "TODO: Add word/page limits and file format requirements.",
    "TODO: Add final submission portal steps once the platform is confirmed.",
    "TODO: Confirm and publish anonymization/double-blind policy wording.",
  ],
};

export const GUIDELINES_DETAILS = {
  formatting: [
    "TODO: Add official template/formatting rules (font, margins, spacing, headings).",
    "TODO: Add citation/references style requirements, if any.",
    "TODO: Add camera-ready preparation instructions after acceptance.",
  ],
};
