import { useEffect, useRef, useState, type ReactNode } from "react";
import { ImageIcon, X } from "lucide-react";

const ASSET_BASE = "https://shivam-codes-dreams.lovable.app";

export function toAbsoluteMediaUrl(url: string): string {
  if (!url) return url;
  if (url.startsWith("/__l5e/")) {
    return `${ASSET_BASE}${url}`;
  }
  return url;
}

export function useInView<T extends HTMLElement>(once = true) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) setVisible(false);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [once]);

  return { ref, visible };
}

export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
}) {
  const { ref, visible } = useInView<HTMLDivElement>();
  return (
    <Tag
      ref={ref as never}
      data-visible={visible}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${className}`}
    >
      {children}
    </Tag>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2/60 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
        {eyebrow}
      </span>
      <h2 className="mt-5 text-3xl font-semibold sm:text-4xl md:text-[2.65rem] md:leading-[1.1]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">{description}</p>
      ) : null}
    </Reveal>
  );
}

export function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 sm:py-24 lg:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function Counter({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const { ref, visible } = useInView<HTMLSpanElement>();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!visible) return;
    let frame = 0;
    const duration = 1200;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(value * eased));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export function MediaPlaceholder({
  label,
  alt,
  className = "",
  onClick,
}: {
  label: string;
  alt?: string;
  className?: string;
  onClick?: () => void;
}) {
  const isImage =
    label.startsWith("/") ||
    label.startsWith("http://") ||
    label.startsWith("https://") ||
    label.startsWith("data:image");

  if (isImage) {
    const src = toAbsoluteMediaUrl(label);
    const imgContent = (
      <img
        src={src}
        alt={alt || "Visual display"}
        loading="lazy"
        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
      />
    );

    const imgBase = `surface-card group relative overflow-hidden rounded-2xl border border-border bg-surface-2 ${className}`;

    if (onClick) {
      return (
        <button
          type="button"
          onClick={onClick}
          className={`${imgBase} block w-full text-left cursor-pointer transition-colors hover:border-primary/50`}
        >
          {imgContent}
        </button>
      );
    }
    return <div className={imgBase}>{imgContent}</div>;
  }

  const content = (
    <>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 grid-lines opacity-70"
        style={{ maskImage: "none" }}
      />
      <ImageIcon className="relative h-6 w-6 text-primary/70" />
      <span className="relative px-4 text-center font-mono text-[11px] leading-relaxed tracking-wide text-muted-foreground">
        {label}
      </span>
      <span className="relative text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
        Upload placeholder
      </span>
    </>
  );

  const base = `surface-card relative flex flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border-dashed p-6 ${className}`;

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`${base} transition-colors hover:border-primary/50`}
      >
        {content}
      </button>
    );
  }
  return <div className={base}>{content}</div>;
}

export function Lightbox({ label, onClose }: { label: string | null; onClose: () => void }) {
  useEffect(() => {
    if (!label) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [label, onClose]);

  if (!label) return null;

  const isImage =
    label.startsWith("/") ||
    label.startsWith("http://") ||
    label.startsWith("https://") ||
    label.startsWith("data:image");
  const src = isImage ? toAbsoluteMediaUrl(label) : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Media preview"
      onClick={onClose}
      className="fixed inset-0 z-100 flex items-center justify-center bg-background/85 p-5 backdrop-blur-md"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close preview"
        className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-2 text-foreground transition-colors hover:text-primary cursor-pointer"
      >
        <X className="h-4 w-4" />
      </button>
      {src ? (
        <img
          onClick={(e) => e.stopPropagation()}
          src={src}
          alt="Visual preview"
          className="max-h-[85vh] w-auto max-w-5xl rounded-2xl border border-border object-contain shadow-2xl"
        />
      ) : (
        <div
          onClick={(e) => e.stopPropagation()}
          className="surface-card flex aspect-video w-full max-w-4xl flex-col items-center justify-center gap-3 rounded-3xl p-8 text-center"
        >
          <ImageIcon className="h-8 w-8 text-primary/70" />
          <p className="font-mono text-sm text-muted-foreground">{label}</p>
          <p className="text-xs text-muted-foreground/70">
            Replace this placeholder with your uploaded image.
          </p>
        </div>
      )}
    </div>
  );
}
