import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import { siteConfig } from "@/lib/site";

/** Structured data so search engines understand who the page is about. */
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: "Software Developer",
  description: siteConfig.description,
  url: siteConfig.url,
  sameAs: [siteConfig.github],
  address: {
    "@type": "PostalAddress",
    addressCountry: "NG",
  },
  knowsAbout: [
    "Go",
    "Python",
    "JavaScript",
    "FastAPI",
    "REST APIs",
    "Retrieval-Augmented Generation",
    "Embeddings",
    "Supabase",
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // Content is generated from local constants, never user input.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </>
  );
}
