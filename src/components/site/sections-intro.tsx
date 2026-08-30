import {
  ArrowRight,
  Code2,
  Compass,
  Download,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  Puzzle,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  aboutCards,
  aboutFocus,
  areasOfInterest,
  currentlyExploring,
  profile,
  skillGroups,
  softSkills,
  stats,
} from "@/data/portfolio";
import { Counter, Reveal, Section, SectionHeading } from "./primitives";
import profilePhoto from "@/assets/shivam-profile.jpg.asset.json";

const aboutIcons = [Code2, Puzzle, Wrench, Sparkles];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 hero-glow" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] grid-lines"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2/60 px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              {profile.status}
            </span>
          </Reveal>

          <Reveal delay={80}>
            <p className="mt-7 font-mono text-sm text-primary">{profile.greeting}</p>
            <h1 className="mt-3 text-4xl font-semibold leading-[1.06] sm:text-5xl lg:text-6xl">
              <span className="gradient-text">{profile.headline}</span>
            </h1>
          </Reveal>

          <Reveal delay={150}>
            <p className="mt-5 text-sm font-medium uppercase tracking-[0.14em] text-muted-foreground">
              {profile.name} — CSE Student · Developer · Technology Enthusiast
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              {profile.intro}
            </p>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                Explore My Work <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#resume"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2/60 px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <Download className="h-4 w-4" /> Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
              >
                Let&apos;s Connect <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={280}>
            <div className="mt-9 flex items-center gap-3">
              {[
                { href: profile.github, icon: Github, label: "GitHub profile" },
                { href: profile.linkedin, icon: Linkedin, label: "LinkedIn profile" },
                { href: `mailto:${profile.email}`, icon: Mail, label: "Email Shivam" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-surface-2/60 text-muted-foreground transition-all hover:-translate-y-0.5 hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
              <span className="ml-1 font-mono text-[11px] tracking-wide text-muted-foreground/70">
                {"</>"} builds &gt; talk
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={180} className="relative">
          <div className="relative mx-auto w-full max-w-sm">
            <div aria-hidden className="absolute -inset-4 rounded-[2rem] bg-primary/10 blur-2xl" />
            <div className="surface-card relative rounded-[1.75rem] p-4">
              <img
                src={profile.photo}
                alt="Shivam Kuamr Shah, Computer Science student and developer"
                loading="eager"
                className="aspect-4/5 w-full rounded-[1.25rem] border border-border object-cover object-top"
              />
              <div className="mt-4 flex items-center justify-between px-1">
                <div>
                  <p className="text-sm font-semibold">{profile.name}</p>
                  <p className="text-xs text-muted-foreground">B.Tech CSE · LPU</p>
                </div>
                <span className="rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-primary">
                  Student
                </span>
              </div>
            </div>
            <div className="glass-panel absolute -bottom-8 -left-8 hidden rounded-2xl px-4 py-3 sm:block">
              <p className="font-mono text-[11px] text-muted-foreground">Currently building</p>
              <p className="text-sm font-semibold">Full-stack + IoT projects</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About"
        title="A Little About Me"
        description="I learn primarily by building — one project at a time."
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted-foreground">
          <p>
            I am <span className="font-semibold text-foreground">{profile.name}</span>, a Computer
            Science and Engineering student at Lovely Professional University. I enjoy building
            practical digital solutions, developing full-stack web applications, working with IoT
            embedded systems, and continuously strengthening my programming and problem-solving
            skills.
          </p>
          <p>My development experience and skill areas include:</p>
          <ul className="flex flex-wrap gap-2">
            {aboutFocus.map((item) => (
              <li
                key={item}
                className="rounded-full border border-border bg-surface-2/60 px-3 py-1.5 text-xs font-medium text-foreground/85"
              >
                {item}
              </li>
            ))}
          </ul>
          <div className="flex items-start gap-3 rounded-2xl border border-border bg-surface-2/40 p-4">
            <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <p className="text-sm">
              B.Tech Computer Science &amp; Engineering, Lovely Professional University — Phagwara,
              Punjab.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {aboutCards.map((card, i) => {
            const Icon = aboutIcons[i % aboutIcons.length]!;
            return (
              <Reveal key={card.title} delay={i * 70}>
                <article className="surface-card group h-full rounded-2xl p-5 transition-transform hover:-translate-y-1">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        <Reveal delay={80}>
          <div className="surface-card h-full rounded-3xl p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                <Compass className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-semibold">Areas I&apos;m Interested In</h3>
                <p className="text-xs text-muted-foreground">Key development interests</p>
              </div>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {areasOfInterest.map((interest) => (
                <li
                  key={interest}
                  className="rounded-xl border border-border bg-surface-2/60 px-3 py-1.5 text-xs font-medium text-foreground/90"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="surface-card h-full rounded-3xl p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                <Layers className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-semibold">Currently Exploring</h3>
                <p className="text-xs text-muted-foreground">Active technical explorations</p>
              </div>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {currentlyExploring.map((tech) => (
                <li
                  key={tech}
                  className="rounded-xl border border-border bg-surface-2/60 px-3 py-1.5 text-xs font-medium text-muted-foreground"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export function Stats() {
  return (
    <section aria-label="Quick stats" className="border-y border-border bg-surface/40 py-14">
      <div className="mx-auto grid w-full max-w-6xl gap-4 px-5 sm:px-8 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 60}>
            <div className="surface-card h-full rounded-2xl p-5 text-center">
              <p className="font-display text-3xl font-semibold text-primary">
                <Counter
                  value={stat.value}
                  prefix={"prefix" in stat ? stat.prefix : ""}
                  suffix={stat.suffix}
                />
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{stat.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Skills"
        title="Technologies I Work With"
        description="The languages, frameworks, databases, and tools verified in my project work."
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 70}>
            <article className="surface-card h-full rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold">{group.title}</h3>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-border bg-surface-2/60 px-3 py-2 text-sm font-medium transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-16">
        <Reveal className="text-center">
          <h3 className="text-2xl font-semibold sm:text-3xl">Soft Skills</h3>
          <p className="mt-3 text-sm text-muted-foreground">
            Collaborative and problem-solving habits that guide my development workflow.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {softSkills.map((skill, i) => (
            <Reveal key={skill} delay={i * 60}>
              <div className="surface-card flex h-full items-center gap-3 rounded-2xl p-5">
                <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />
                <p className="text-sm font-semibold">{skill}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
