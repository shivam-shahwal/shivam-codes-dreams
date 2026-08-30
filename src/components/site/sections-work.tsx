import { useMemo, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Check,
  Compass,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  Linkedin,
  Mail,
  MapPin,
  Palette,
  Phone,
  Send,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import {
  achievements,
  careerGoal,
  certificates,
  designProject,
  education,
  galleryItems,
  journey,
  profile,
  projectFilters,
  projects,
  training,
  whatIBring,
} from "@/data/portfolio";
import { Lightbox, MediaPlaceholder, Reveal, Section, SectionHeading } from "./primitives";

const isReal = (value: string) => /^https?:\/\//.test(value);

export function Projects() {
  const [filter, setFilter] = useState("All");
  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.filters.includes(filter))),
    [filter],
  );

  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Projects"
        title="Featured Projects"
        description="Full-stack web, IoT embedded systems, and AI-powered applications I have designed and developed."
      />

      <Reveal className="mt-10 flex flex-wrap justify-center gap-2">
        {projectFilters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${filter === f
              ? "border-primary/50 bg-primary/12 text-primary"
              : "border-border bg-surface-2/50 text-muted-foreground hover:text-foreground"
              }`}
          >
            {f}
          </button>
        ))}
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {visible.map((project, i) => (
          <Reveal key={project.slug} delay={i * 80}>
            <article className="surface-card group flex h-full flex-col overflow-hidden rounded-3xl transition-transform hover:-translate-y-1">
              <MediaPlaceholder
                label={project.image}
                className="aspect-16/10 w-full rounded-none border-0 border-b border-dashed"
              />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-primary/35 bg-primary/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-primary">
                    {project.category}
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {project.date}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-semibold">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 6).map((tech) => (
                    <li
                      key={tech}
                      className="rounded-lg border border-border bg-surface-2/60 px-2 py-1 text-[11px] font-medium text-muted-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <ul className="mt-4 grid gap-1.5">
                  {project.features.slice(0, 3).map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-[13px] text-muted-foreground"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2 pt-2">
                  <Link
                    to="/projects/$slug"
                    params={{ slug: project.slug }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[13px] font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                  >
                    Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <ProjectLink href={project.github} icon={Github} label="GitHub" />
                  <ProjectLink href={project.liveDemo} icon={ExternalLink} label="View Project" />
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function ProjectLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: typeof Github;
  label: string;
}) {
  const real = isReal(href);
  if (!real) {
    return (
      <span
        title={href}
        className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full border border-dashed border-border px-4 py-2 text-[13px] font-medium text-muted-foreground/70"
      >
        <Icon className="h-3.5 w-3.5" /> {label}
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-[13px] font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
    >
      <Icon className="h-3.5 w-3.5" /> {label}
    </a>
  );
}

export function Experience() {
  return (
    <Section id="experience" className="bg-surface/30">
      <SectionHeading
        eyebrow="Journey &amp; Experience"
        title="Training &amp; Practical Experience"
        description="Hands-on design training, graphic projects, and student milestones."
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <ol className="relative border-l border-border pl-6">
          {journey.map((item, i) => (
            <Reveal
              as="li"
              key={`${item.year}-${i}`}
              delay={i * 70}
              className="relative pb-8 last:pb-0"
            >
              <span className="absolute -left-[1.9rem] top-1.5 grid h-3 w-3 place-items-center rounded-full border border-primary/60 bg-background">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              </span>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
                {item.year}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </Reveal>
          ))}
        </ol>

        <div className="grid gap-6">
          <Reveal delay={120}>
            <article className="surface-card rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                  Training / Experience
                </p>
                <span className="rounded-full border border-primary/35 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-primary">
                  {training.role}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-semibold">{training.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{training.duration}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {training.summary}
              </p>
              <ul className="mt-4 grid gap-2">
                {training.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-xs text-muted-foreground">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {training.tools.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-border bg-surface-2/60 px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <MediaPlaceholder label={training.image} className="mt-6 aspect-16/9 w-full" />
            </article>
          </Reveal>

          <Reveal delay={180}>
            <article className="surface-card rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                  Design Project
                </p>
                <span className="rounded-full border border-border bg-surface-2/60 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                  {designProject.date}
                </span>
              </div>
              <h3 className="mt-4 flex items-center gap-2 text-xl font-semibold">
                <Palette className="h-5 w-5 text-primary" />
                {designProject.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {designProject.summary}
              </p>
              <ul className="mt-4 grid gap-2">
                {designProject.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-xs text-muted-foreground">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {designProject.tools.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-border bg-surface-2/60 px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <MediaPlaceholder label={designProject.image} className="mt-6 aspect-16/9 w-full" />
            </article>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

export function Achievements({ onPreview }: { onPreview: (label: string) => void }) {
  const icons = [Trophy, Award, BadgeCheck, Zap];
  return (
    <Section id="achievements">
      <SectionHeading
        eyebrow="Achievements"
        title="Milestones &amp; Hackathons"
        description="Verified coding consistency, daily practice badges, and national hackathon participation."
      />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((a, i) => {
          const Icon = icons[i % icons.length]!;
          return (
            <Reveal key={a.title} delay={i * 80}>
              <article className="surface-card flex h-full flex-col rounded-3xl p-6 transition-transform hover:-translate-y-1">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-primary/30 bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-base font-semibold leading-snug">{a.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.text}</p>
                {a.image ? (
                  <button
                    type="button"
                    onClick={() => onPreview(a.image!)}
                    className="mt-4 inline-flex w-fit items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                  >
                    View Certificate <ArrowUpRight className="h-3 w-3" />
                  </button>
                ) : null}
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

export function Certificates({ onPreview }: { onPreview: (label: string) => void }) {
  return (
    <Section id="certificates" className="bg-surface/30">
      <SectionHeading
        eyebrow="Certificates"
        title="Certifications &amp; Badges"
        description="Certifications and course badges verified from my learning path."
      />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((c, i) => (
          <Reveal key={c.name} delay={i * 80}>
            <article className="surface-card flex h-full flex-col rounded-3xl p-5">
              {c.image ? (
                <button
                  type="button"
                  onClick={() => onPreview(c.image!)}
                  className="aspect-16/10 w-full overflow-hidden rounded-2xl border border-border bg-surface-2"
                >
                  <img
                    src={c.image}
                    alt={`${c.name} certificate`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                  />
                </button>
              ) : (
                <MediaPlaceholder
                  label={`[${c.name.toUpperCase()} CERTIFICATE]`}
                  className="aspect-16/10 w-full"
                  onClick={() => onPreview(`[${c.name.toUpperCase()} CERTIFICATE]`)}
                />
              )}
              <h3 className="mt-5 text-base font-semibold leading-snug">{c.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {c.platform} · {c.date}
              </p>
              <button
                type="button"
                onClick={() => onPreview(c.image ?? `[${c.name.toUpperCase()} CERTIFICATE]`)}
                className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-border px-4 py-2 text-[13px] font-medium transition-colors hover:border-primary/50 hover:text-primary"
              >
                View Certificate <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education">
      <SectionHeading eyebrow="Education" title="Academic Background" />
      <ol className="mx-auto mt-14 max-w-3xl border-l border-border pl-6 sm:pl-8">
        {education.map((e, i) => (
          <Reveal as="li" key={e.institution} delay={i * 80} className="relative pb-9 last:pb-0">
            <span className="absolute -left-[2.05rem] top-4 grid h-4 w-4 place-items-center rounded-full border border-primary/50 bg-background sm:-left-[2.55rem]">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
            <article className="surface-card rounded-2xl p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                  {e.period}
                </span>
                {e.current ? (
                  <span className="rounded-full border border-primary/35 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-primary">
                    Current
                  </span>
                ) : null}
              </div>
              <h3 className="mt-3 flex items-center gap-2 text-lg font-semibold">
                <GraduationCap className="h-4.5 w-4.5 text-primary" />
                {e.institution}
              </h3>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" /> {e.location}
              </p>
              <p className="mt-3 text-sm text-foreground/90">{e.degree}</p>
              <p className="mt-3 inline-flex rounded-lg border border-border bg-surface-2/60 px-3 py-1.5 text-sm font-semibold">
                {e.score}
              </p>
            </article>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

export function CareerGoal() {
  return (
    <Section id="career-goal" className="bg-surface/30">
      <SectionHeading
        eyebrow="Direction"
        title="My Career Goal"
        description="A student perspective on engineering practical software solutions and continuous growth."
      />

      <div className="mx-auto mt-14 max-w-4xl">
        <Reveal>
          <div className="surface-card rounded-3xl p-8 sm:p-10">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl border border-primary/30 bg-primary/10 text-primary">
                <Target className="h-6 w-6" />
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
                  Professional Focus
                </p>
                <h3 className="text-xl font-semibold">Building &amp; Growing in Tech</h3>
              </div>
            </div>

            <blockquote className="mt-6 border-l-2 border-primary/60 pl-4 text-base font-medium leading-relaxed text-foreground sm:text-lg">
              &ldquo;{careerGoal.statement}&rdquo;
            </blockquote>

            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              {careerGoal.supporting}
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export function WhatIBring() {
  const icons = [Lightbulb, HeartHandshake, Zap, Compass];
  return (
    <Section id="what-i-bring">
      <SectionHeading
        eyebrow="Value"
        title="What I Bring"
        description="Strengths developed through consistent coursework, hands-on projects, and hackathons."
      />

      <div className="mx-auto mt-14 max-w-4xl">
        <Reveal>
          <p className="surface-card rounded-2xl p-6 text-center text-sm leading-relaxed text-foreground/90 sm:text-base">
            {whatIBring.statement}
          </p>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whatIBring.cards.map((card, i) => {
            const Icon = icons[i % icons.length]!;
            return (
              <Reveal key={card.title} delay={i * 70}>
                <div className="surface-card flex h-full flex-col rounded-2xl p-5">
                  <span className="grid h-9 w-9 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold">{card.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {card.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

export function Resume() {
  return (
    <Section id="resume" className="bg-surface/30">
      <Reveal>
        <div className="surface-card grid gap-8 rounded-3xl p-8 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2/60 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
              Resume
            </span>
            <h2 className="mt-5 text-3xl font-semibold sm:text-4xl">My Resume</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              {profile.resumeSummary}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                <FileText className="h-4 w-4" /> View Resume
              </a>
              <a
                href={profile.resumeUrl}
                download="Shivam_Kumar_Shah_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold transition-colors hover:border-primary/50 hover:text-primary"
              >
                <Download className="h-4 w-4" /> Download Resume
              </a>
            </div>
          </div>
          <MediaPlaceholder label={profile.resumePreview} className="aspect-4/3 w-full" />
        </div>
      </Reveal>
    </Section>
  );
}

export function Gallery({ onPreview }: { onPreview: (label: string) => void }) {
  return (
    <Section id="gallery">
      <SectionHeading
        eyebrow="Gallery"
        title="Behind The Projects"
        description="Screenshots, hardware testing photos, and visual documentation from my development work."
      />
      <div className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {galleryItems.map((item, i) => {
          const target = item.src ?? item.label;
          return (
            <Reveal key={item.label + i} delay={(i % 3) * 60} className="break-inside-avoid">
              <div className="group relative">
                <MediaPlaceholder
                  label={target}
                  alt={item.label}
                  onClick={() => onPreview(target)}
                  className={`w-full ${item.tall ? "aspect-3/4" : "aspect-4/3"}`}
                />
                {item.src ? (
                  <p className="mt-2 text-xs text-muted-foreground">{item.label}</p>
                ) : null}
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy email");
    }
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      form.reset();
      toast.success("Message ready to send", {
        description: `Connect a mail service to deliver messages, or email ${profile.email} directly.`,
      });
    }, 600);
  };

  return (
    <Section id="contact" className="bg-surface/30">
      <SectionHeading
        eyebrow="Contact"
        title="Let's Build Something Together."
        description="I'm continuously learning, building, and exploring new technologies. I'm open to meaningful projects, collaboration, and opportunities where I can contribute, learn, and grow."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="grid content-start gap-4">
          <Reveal>
            <div className="surface-card rounded-2xl p-5">
              <p className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                <Mail className="h-3.5 w-3.5 text-primary" /> Email
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-3 block break-all text-sm font-medium transition-colors hover:text-primary"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium transition-colors hover:border-primary/50 hover:text-primary"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy email"}
              </button>
            </div>
          </Reveal>

          <Reveal delay={70}>
            <div className="surface-card grid gap-3 rounded-2xl p-5">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-3 text-sm transition-colors hover:text-primary"
              >
                <Linkedin className="h-4 w-4 text-primary" /> LinkedIn
                <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-muted-foreground" />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-3 text-sm transition-colors hover:text-primary"
              >
                <Github className="h-4 w-4 text-primary" /> GitHub
                <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-muted-foreground" />
              </a>
              <a
                href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-3 text-sm transition-colors hover:text-primary"
              >
                <Phone className="h-4 w-4 text-primary" /> {profile.phone}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <form onSubmit={onSubmit} className="surface-card grid gap-4 rounded-3xl p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="name" label="Name" placeholder="Your name" />
              <Field id="email" label="Email" type="email" placeholder="you@example.com" />
            </div>
            <Field id="subject" label="Subject" placeholder="What is this about?" />
            <div className="grid gap-2">
              <label
                htmlFor="message"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="Tell me a little about it..."
                className="rounded-xl border border-input bg-surface-2/50 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus-visible:border-primary/60 focus-visible:ring-2 focus-visible:ring-ring/40"
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="mt-1 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-60"
            >
              <Send className="h-4 w-4" /> {sending ? "Sending..." : "Send Message"}
            </button>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

function Field({
  id,
  label,
  type = "text",
  placeholder,
}: {
  id: string;
  label: string;
  type?: string;
  placeholder: string;
}) {
  return (
    <div className="grid gap-2">
      <label
        htmlFor={id}
        className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required
        placeholder={placeholder}
        className="rounded-xl border border-input bg-surface-2/50 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus-visible:border-primary/60 focus-visible:ring-2 focus-visible:ring-ring/40"
      />
    </div>
  );
}

export { Lightbox };
