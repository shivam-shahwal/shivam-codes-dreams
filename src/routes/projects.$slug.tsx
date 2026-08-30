import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Check, ExternalLink, Github } from "lucide-react";
import { projects } from "@/data/portfolio";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { BackToTop } from "@/components/site/back-to-top";
import { Lightbox, MediaPlaceholder, Reveal } from "@/components/site/primitives";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Project not found | Shivam Kuamr Shah" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const t = `${loaderData.project.title} — Case Study | Shivam Kuamr Shah`;
    return {
      meta: [
        { title: t },
        { name: "description", content: loaderData.project.description },
        { property: "og:title", content: t },
        { property: "og:description", content: loaderData.project.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/projects/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/projects/${params.slug}` }],
    };
  },
  notFoundComponent: ProjectNotFound,
  component: CaseStudy,
});

function ProjectNotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-5 text-center">
      <h1 className="text-2xl font-semibold">Project not found</h1>
      <Link to="/" className="text-sm text-primary underline-offset-4 hover:underline">
        Back to portfolio
      </Link>
    </div>
  );
}

const isReal = (value: string) => /^https?:\/\//.test(value);

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal className="surface-card rounded-3xl p-6 sm:p-8">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="mt-4 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </Reveal>
  );
}

function List({ items }: { items: readonly string[] }) {
  return (
    <ul className="grid gap-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function CaseStudy() {
  const { project } = Route.useLoaderData();
  const [preview, setPreview] = useState<string | null>(null);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="relative">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] hero-glow"
        />
        <div className="relative mx-auto w-full max-w-5xl px-5 pb-20 pt-32 sm:px-8 sm:pt-40">
          <Link
            to="/"
            hash="projects"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" /> Back to projects
          </Link>

          <Reveal className="mt-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-primary/35 bg-primary/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-primary">
                {project.category}
              </span>
              <span className="font-mono text-[11px] text-muted-foreground">{project.date}</span>
            </div>
            <h1 className="mt-5 text-3xl font-semibold sm:text-5xl">
              <span className="gradient-text">{project.title}</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
              {project.overview}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {[
                { href: project.github, label: "GitHub", icon: Github },
                { href: project.liveDemo, label: "Live Demo", icon: ExternalLink },
              ].map(({ href, label, icon: Icon }) =>
                isReal(href) ? (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                  >
                    <Icon className="h-4 w-4" /> {label} <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full border border-dashed border-border px-5 py-2.5 text-sm font-medium text-muted-foreground"
                  >
                    <Icon className="h-4 w-4" /> {label}: {href}
                  </span>
                ),
              )}
            </div>
          </Reveal>

          <Reveal delay={100} className="mt-10">
            <MediaPlaceholder
              label={project.image}
              onClick={() => setPreview(project.image)}
              className="aspect-16/9 w-full rounded-3xl"
            />
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Block title="Problem">{project.problem}</Block>
            <Block title="Objective">{project.objective}</Block>
            <Block title="Solution">{project.solution}</Block>
            <Block title="Technology Stack">
              <ul className="flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <li
                    key={t}
                    className="rounded-lg border border-border bg-surface-2/60 px-2.5 py-1.5 text-[13px] font-medium text-foreground/90"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </Block>
            <Block title="Key Features">
              <List items={project.features} />
            </Block>
            <Block title="Architecture / Workflow">
              <ol className="grid gap-3">
                {project.architecture.map((step, i) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg border border-primary/30 bg-primary/10 font-mono text-[11px] text-primary">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </Block>
            <Block title="My Contribution">
              <List items={project.contribution} />
            </Block>
            <Block title="Challenges">
              <List items={project.challenges} />
            </Block>
            <Block title="Learning">
              <List items={project.learning} />
            </Block>
            <Block title="Outcome">{project.outcome}</Block>
            <Block title="Future Improvements">
              <List items={project.futureImprovements} />
            </Block>
          </div>

          <Reveal className="mt-12">
            <h2 className="text-lg font-semibold">Screenshots &amp; Visuals</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {project.gallery.map((g, i) => {
                const target = g.src ?? g.label;
                return (
                  <div key={g.label + i} className="group relative">
                    <MediaPlaceholder
                      label={target}
                      alt={g.label}
                      onClick={() => setPreview(target)}
                      className="aspect-16/10 w-full"
                    />
                    {g.src ? <p className="mt-2 text-xs text-muted-foreground">{g.label}</p> : null}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </main>
      <Footer />
      <BackToTop />
      <Lightbox label={preview} onClose={() => setPreview(null)} />
    </div>
  );
}
