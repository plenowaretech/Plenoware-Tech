import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Faq from "@/components/Faq";
import AboutPageClient from "./AboutPageClient";

/* ─────────────────────────────────────────────────────────────────────────────
   SEO Metadata
───────────────────────────────────────────────────────────────────────────── */

export const metadata: Metadata = {
  // The root layout template appends "| Plenoware Tech" automatically.
  // So this renders as: "About Us | Software Development Company in Bengaluru | Plenoware Tech"
  title: "About Us | Software Development Company in Bengaluru",
  description:
    "Learn about Plenoware Tech — a UDYAM-registered software development company in Whitefield, Bengaluru. We build websites, web apps, Android & Flutter apps, and SaaS products for businesses across India.",
  keywords: [
    "about Plenoware Tech",
    "software development company Bengaluru",
    "MSME software agency India",
    "web development company Bengaluru",
    "Flutter app development India",
    "Android app development company",
    "startup software development",
    "custom software development India",
    "Nafis Quaisar founder",
    "Plenoware Tech team",
    "Whitefield IT company",
    "Bengaluru software company",
  ],
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
  openGraph: {
    // OG tags do not use the template — include full brand explicitly.
    type: "website",
    url: `${siteConfig.url}/about`,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    title: "About Plenoware Tech | Software Development Company in Bengaluru",
    description:
      "UDYAM-registered software development company from Whitefield, Bengaluru. We build web apps, mobile apps, and SaaS products for startups and enterprises across India.",
    images: [
      {
        url: `${siteConfig.url}/api/og?title=About+Plenoware+Tech&type=page`,
        width: 1200,
        height: 630,
        alt: "About Plenoware Tech — Software Development Company in Bengaluru",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@plenowaretech",
    creator: "@plenowaretech",
    title: "About Plenoware Tech | Software Development Company in Bengaluru",
    description:
      "UDYAM-registered software studio from Bengaluru building web apps, mobile apps, and digital products.",
    images: [`${siteConfig.url}/api/og?title=About+Plenoware+Tech&type=page`],
  },
};

/* ─────────────────────────────────────────────────────────────────────────────
   JSON-LD structured data
───────────────────────────────────────────────────────────────────────────── */

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  // @id must match the homepage JsonLd.tsx orgSchema() so Google merges them
  // into a single knowledge graph entity instead of treating them as two separate orgs.
  "@id": `${siteConfig.url}/#organization`,
  name: "Plenoware Tech",
  legalName: "Plenoware Tech",
  url: siteConfig.url,
  logo: {
    "@type": "ImageObject",
    url: `${siteConfig.url}/logo.png`,
    width: 512,
    height: 512,
  },
  description:
    "Plenoware Tech is a UDYAM-registered software development company from Bengaluru, India, specialising in web applications, mobile apps, Flutter, UI/UX design and SaaS development.",
  foundingDate: String(siteConfig.foundedYear),
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.contact.streetAddress,
    addressLocality: siteConfig.contact.city,
    addressRegion: siteConfig.contact.state,
    postalCode: siteConfig.contact.postalCode,
    addressCountry: siteConfig.contact.countryCode,
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: siteConfig.contact.phone,
      contactType: "customer service",
      email: siteConfig.contact.email,
      availableLanguage: ["English", "Hindi"],
    },
  ],
  sameAs: [
    siteConfig.social.linkedin,
    siteConfig.social.instagram,
    siteConfig.social.facebook,
  ],
  founder: {
    "@type": "Person",
    // @id ties this Person entity to the same founder referenced in JsonLd.tsx
    "@id": `${siteConfig.url}/#founder`,
    name: siteConfig.founder,
    // Standardised to "Founder & CEO" across all pages — matches About page content
    jobTitle: "Founder & CEO",
    worksFor: { "@id": `${siteConfig.url}/#organization` },
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
    { "@type": "ListItem", position: 2, name: "About", item: `${siteConfig.url}/about` },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Where is Plenoware Tech located?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Our head office is in ${siteConfig.contact.streetAddress}, ${siteConfig.contact.city}, ${siteConfig.contact.state} ${siteConfig.contact.postalCode}. We serve clients across India and internationally.`,
      },
    },
    {
      "@type": "Question",
      name: "What technologies does Plenoware Tech specialise in?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We specialise in Next.js, React, TypeScript, Flutter, Kotlin, Node.js, Firebase, PostgreSQL and AWS. We always adopt the best technology for your specific requirements.",
      },
    },
    {
      "@type": "Question",
      name: "How long does a typical project take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A standard web application takes 4–8 weeks. A mobile app typically takes 6–12 weeks. Complex enterprise platforms are planned on a dedicated roadmap. We provide a precise timeline after the discovery call.",
      },
    },
    {
      "@type": "Question",
      name: "Is Plenoware Tech MSME registered?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Plenoware Tech is officially registered under UDYAM (MSME), Government of India. Founded on 25 October 2023.",
      },
    },
    {
      "@type": "Question",
      name: "Does Plenoware Tech work with startups?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely. We love working with startups — from idea validation and MVP development to scaling products post-launch. We offer startup-friendly pricing without compromising quality.",
      },
    },
  ],
};

/* ─────────────────────────────────────────────────────────────────────────────
   Page (Server Component)
───────────────────────────────────────────────────────────────────────────── */

export default function AboutPage() {
  return (
    <>
      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        suppressHydrationWarning
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        suppressHydrationWarning
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        suppressHydrationWarning
      />

      <Navbar />

      {/*
        ── AEO: Answer-First "Quick Facts" block ────────────────────────────
        Server-rendered immediately after Navbar so it appears in the raw HTML
        before the client component hydrates. Answer engines (SGE, Perplexity,
        Bing AI) can extract entity facts directly without executing JavaScript.
      */}
      <section
        aria-label="Quick facts about Plenoware Tech"
        className="sr-only"
        style={{ position: "absolute", left: "-9999px" }}
      >
        {/* Hidden from visual UI but accessible to crawlers and screen readers */}
        <h2>What is Plenoware Tech?</h2>
        <p>
          Plenoware Tech is a UDYAM-registered software development company with its main branch in Whitefield, Bengaluru, Karnataka, India.
          Founded in October 2023 by Nafis Quaisar and co-founded by Saheb Alam, the company builds websites,
          web applications, Android apps, Flutter apps, SaaS products, and custom software for businesses in Bengaluru
          and remotely across India, including Patna, Darbhanga, and Jhanjharpur in Bihar.
        </p>
        <dl>
          <dt>Company Name</dt><dd>Plenoware Tech</dd>
          <dt>Founded</dt><dd>25 October 2023</dd>
          <dt>Founder</dt><dd>Nafis Quaisar</dd>
          <dt>Co-Founder</dt><dd>Saheb Alam</dd>
          <dt>Physical Location</dt><dd>Whitefield, Bengaluru, Karnataka 560066, India</dd>
          <dt>Primary Market</dt><dd>Bengaluru / Karnataka</dd>
          <dt>Service Areas</dt><dd>Bengaluru, Karnataka, Patna, Darbhanga, Jhanjharpur, and across India</dd>
          <dt>Registration</dt><dd>UDYAM (MSME) — Government of India</dd>
          <dt>Website</dt><dd>{siteConfig.url}</dd>
          <dt>Email</dt><dd>{siteConfig.contact.email}</dd>
          <dt>Phone</dt><dd>{siteConfig.contact.phone}</dd>
          <dt>Services</dt><dd>Web Development, Android App Development, Flutter App Development, UI/UX Design, Backend &amp; API Development, SaaS &amp; MVP Development</dd>
        </dl>
      </section>

      <AboutPageClient />
      <Faq />
      <Footer />
    </>
  );
}

