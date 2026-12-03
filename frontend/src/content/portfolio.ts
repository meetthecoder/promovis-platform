// Case studies for /portfolio. Add another object to `caseStudies` to publish a new client.
// Keep claims to what was actually delivered — no metrics or testimonials unless verified.

export type Status = "Completed" | "In progress" | "Drafted";

export type JourneyVisual =
  | { kind: "identity"; name: string; role: string; location: string; tags: string[] }
  | { kind: "palette"; logoNote: string; typeNote: string }
  | { kind: "strategy"; pillars: string[]; regions: string[]; tone: string[] }
  | { kind: "copy"; hooks: string[]; languages: string[] }
  | {
      kind: "creatives";
      /** `image` is optional: drop an approved file into /public and reference it here. */
      cards: { kicker: string; title: string; format: string; image?: string | null }[];
    }
  | { kind: "website"; url: string; sections: string[] }
  | { kind: "channels"; channels: string[] };

export type CaseStudy = {
  slug: string;
  client: string;
  role: string;
  location: string;
  industry: string;
  title: string;
  year: string;
  status: Status;
  theme: { bg: string; ink: string; accent: string; soft: string };
  palette: { name: string; hex: string }[];
  brief: string;
  approach: string;
  audience: string[];
  services: string[];
  facts: { value: string; label: string }[];
  journey: {
    title: string;
    copy: string;
    items: { label: string; status: Status }[];
    visual: JourneyVisual;
  }[];
  topics: { group: string; items: string[] }[];
  standing: { label: string; value: string; status: Status }[];
  website?: { label: string; href: string } | null;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "dr-shubhra-sharma",
    client: "Dr. Shubhra Sharma",
    role: "Head & Neck Cancer Surgeon",
    location: "Jaipur, Rajasthan",
    industry: "Healthcare",
    title: "A clearer digital voice for specialist cancer care",
    year: "2026",
    status: "In progress",
    theme: { bg: "#f6efe7", ink: "#2b1520", accent: "#642b43", soft: "#b97880" },
    palette: [
      { name: "Warm ivory", hex: "#F6EFE7" },
      { name: "Deep burgundy", hex: "#642B43" },
      { name: "Dusty rose", hex: "#B97880" },
    ],
    brief:
      "An independent, surgeon-led brand that makes information about oral and head-and-neck cancer easy for patients and families to understand — warning signs, tobacco risks, biopsy, treatment and recovery — while encouraging timely medical assessment.",
    approach:
      "We built the brand from the inside out: a clear position, a calm visual language, a content plan for real patient questions, and website copy that carries the same voice everywhere.",
    audience: ["Patients", "Families", "Caregivers"],
    services: [
      "Brand Direction",
      "Content Strategy",
      "Medical Copywriting",
      "Social Graphics",
      "Reel Creative Direction",
      "AI-Assisted Imagery",
      "Website Content & UX Support",
    ],
    facts: [
      { value: "10", label: "Workstreams" },
      { value: "8", label: "Content themes" },
      { value: "7", label: "Services" },
      { value: "1", label: "Live website" },
    ],
    journey: [
      {
        title: "Finding the voice",
        copy: "Before any design, we defined who the brand is: an independent, surgeon-led identity that always puts the patient first.",
        items: [{ label: "Brand positioning & messages", status: "Drafted" }],
        visual: {
          kind: "identity",
          name: "Dr. Shubhra Sharma",
          role: "Head & Neck Cancer Surgeon",
          location: "Jaipur",
          tags: ["Independent", "Surgeon-led", "Patient-first"],
        },
      },
      {
        title: "Shaping the look",
        copy: "A calm, editorial look that feels trustworthy rather than clinical: warm ivory, deep burgundy and dusty rose, with clear rules for type and artwork.",
        items: [{ label: "Visual identity guidance", status: "Drafted" }],
        visual: {
          kind: "palette",
          logoNote: "Lotus & ribbon logo direction",
          typeNote: "Editorial serif typography",
        },
      },
      {
        title: "Planning the conversation",
        copy: "Content pillars built around the questions patients actually ask, for audiences across Jaipur and neighbouring states, in a calm and compassionate tone.",
        items: [{ label: "Social media content strategy", status: "Drafted" }],
        visual: {
          kind: "strategy",
          pillars: [
            "Warning signs",
            "Tobacco & prevention",
            "Diagnosis & biopsy",
            "Treatment & reassurance",
            "Everyday mouth concerns",
            "Awareness days",
          ],
          regions: ["Jaipur", "Rajasthan", "Uttar Pradesh", "Madhya Pradesh"],
          tone: ["Calm", "Compassionate", "Medically responsible"],
        },
      },
      {
        title: "Writing the words",
        copy: "Reel hooks, scripts and captions in English and Hinglish, with patient-friendly wording, search-friendly keywords and clear calls to action.",
        items: [
          { label: "Reel concepts & script support", status: "Drafted" },
          { label: "Captions & search-oriented copy", status: "Drafted" },
        ],
        visual: {
          kind: "copy",
          hooks: [
            "Does a biopsy spread cancer?",
            "The 1-minute mouth self-check",
            "Five steps to quit gutkha",
            "A cancer diagnosis is not the end",
          ],
          languages: ["English", "Hinglish"],
        },
      },
      {
        title: "Designing the visuals",
        copy: "Intro graphics, an educational carousel, awareness-day creative and medical illustrations — plus detailed briefs for every 9:16 Reel cover.",
        items: [
          { label: "Social graphics & AI imagery", status: "Completed" },
          { label: "Reel-cover creative direction", status: "Drafted" },
        ],
        visual: {
          kind: "creatives",
          cards: [
            { kicker: "Intro Reel cover", title: "Meet Dr. Shubhra Sharma", format: "9:16" },
            { kicker: "Page orientation", title: "What to expect on this page", format: "4:5" },
            { kicker: "Educational carousel", title: "What is a biopsy?", format: "4:5" },
            { kicker: "Awareness poster", title: "National Cancer Awareness Day", format: "4:5" },
          ],
        },
      },
      {
        title: "Building the website",
        copy: "Website copy rewritten section by section and a reviewed theme, so the live site speaks in the same voice as the social content.",
        items: [
          { label: "WordPress content & page support", status: "In progress" },
          { label: "Website scope documentation", status: "Drafted" },
        ],
        visual: {
          kind: "website",
          url: "drshubhrasharma.in",
          sections: ["Hero", "About", "Expertise", "Career", "Contact", "Footer"],
        },
      },
      {
        title: "Preparing the channels",
        copy: "Profile copy, descriptions and content recommendations so every channel introduces the doctor in the same clear way.",
        items: [{ label: "Social profile & channel copy", status: "Drafted" }],
        visual: { kind: "channels", channels: ["Instagram", "Facebook", "YouTube"] },
      },
    ],
    topics: [
      { group: "Introduction", items: ["Logo reveal", "Meet Dr. Shubhra Sharma", "What to expect on this page"] },
      { group: "Professional journey", items: ["Why trust me?", "Dentist to cancer surgeon?"] },
      { group: "Warning signs", items: ["Persistent mouth ulcers", "Five warning signs", "1-minute mouth self-check"] },
      { group: "Prevention", items: ["Supari & OSMF", "Five steps to quit gutkha"] },
      { group: "Diagnosis", items: ["What is a biopsy?", "Does a biopsy spread cancer?"] },
      { group: "Reassurance", items: ["A diagnosis is not the end", "Treatment & reconstruction explained"] },
      { group: "Everyday concerns", items: ["Sharp tooth & loose dentures", "Earache & referred pain"] },
      { group: "Awareness", items: ["National Cancer Awareness Day"] },
    ],
    standing: [
      { label: "Website", value: "Live, with refinements underway", status: "In progress" },
      { label: "Social creative", value: "Graphics and illustrations delivered", status: "Completed" },
      { label: "Scripts & strategy", value: "Ready for production", status: "Drafted" },
    ],
    website: { label: "drshubhrasharma.in", href: "https://drshubhrasharma.in/" },
  },
];
