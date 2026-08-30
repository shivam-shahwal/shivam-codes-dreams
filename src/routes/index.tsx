import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import profilePhoto from "@/assets/shivam-profile.jpg.asset.json";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { BackToTop } from "@/components/site/back-to-top";
import { Lightbox } from "@/components/site/primitives";
import { About, Hero, Skills, Stats } from "@/components/site/sections-intro";
import {
  Achievements,
  CareerGoal,
  Certificates,
  Contact,
  Education,
  Experience,
  Gallery,
  Projects,
  Resume,
  WhatIBring,
} from "@/components/site/sections-work";
import { profile } from "@/data/portfolio";

const title = "Shivam Kuamr Shah | Computer Science Student & Developer";
const ogImage = `https://shivam-codes-dreams.lovable.app${profile.photo}`;
const description =
  "Portfolio of Shivam Kuamr Shah, a Computer Science & Engineering student showcasing projects in full-stack development, IoT, AI-powered applications, UI/UX, and programming.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "https://shivam-codes-dreams.lovable.app/" },
      { property: "og:image", content: ogImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: ogImage },
    ],
    links: [{ rel: "canonical", href: "https://shivam-codes-dreams.lovable.app/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: profile.name,
          jobTitle: profile.title,
          email: `mailto:${profile.email}`,
          alumniOf: "Lovely Professional University",
          sameAs: [profile.github, profile.linkedin],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [preview, setPreview] = useState<string | null>(null);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Experience />
        <Achievements />
        <Certificates onPreview={setPreview} />
        <CareerGoal />
        <WhatIBring />
        <Resume />
        <Gallery onPreview={setPreview} />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <Lightbox label={preview} onClose={() => setPreview(null)} />
    </div>
  );
}
