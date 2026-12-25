
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

// Shared layout and design tokens
export const wrap =
  'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12';

export const panel =
  'rounded-panel border border-line bg-panel';

export const button =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line bg-panel px-4 py-2.5 text-sm font-semibold text-ink transition duration-200 hover:border-accent hover:bg-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-panel disabled:pointer-events-none disabled:opacity-50';

export const primary =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-transparent bg-accent-fill px-4 py-2.5 text-sm font-bold text-accent-ink shadow-[0_5px_24px_#316deb35] transition duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-panel disabled:pointer-events-none disabled:opacity-50';

export const iconButton =
  `${button} w-11 shrink-0 !px-0`;

export const mono =
  'font-mono text-sm font-medium tracking-[0.08em]';

// Section component
interface SectionProps {
  id: string;
  n: string;
  label: string;
  title: string;
  intro?: string;
  children: ReactNode;
}

export function Section({
  id,
  n,
  label,
  title,
  intro,
  children,
}: SectionProps) {
  const reduced = useReducedMotion();

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="border-t border-line/70 py-14 sm:py-20"
    >
      <div className={wrap}>
        <motion.div
          initial={
            reduced
              ? false
              : { y: 10, opacity: 0 }
          }
          whileInView={
            reduced
              ? undefined
              : { y: 0, opacity: 1 }
          }
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: reduced ? 0 : 0.5,
            ease: 'easeOut',
          }}
          className="mb-7 sm:mb-9"
        >
          <p
            className={`${mono} flex items-center gap-3 uppercase text-accent`}
          >
            <span
              aria-hidden="true"
              className="h-px w-6 bg-accent"
            />
            {n} / {label}
          </p>

          <h2
            id={`${id}-heading`}
            tabIndex={-1}
            className="mt-3 font-display text-[clamp(2rem,5vw,3.25rem)] leading-[1.04] font-bold tracking-[-.045em]"
          >
            {title}
          </h2>

          {intro && (
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
              {intro}
            </p>
          )}
        </motion.div>

        {children}
      </div>
    </section>
  );
}

// External link component
interface ExternalProps {
  href: string;
  children: ReactNode;
  className?: string;
}

export function External({
  href,
  children,
  className = button,
}: ExternalProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}

      <span className="sr-only">
        (opens in a new tab)
      </span>

      <ArrowUpRight
        size={15}
        aria-hidden="true"
        className="shrink-0"
      />
    </a>
  );
}

// Category filter component
interface FiltersProps {
  items: readonly string[];
  selected: string;
  onSelect: (item: string) => void;
  label: string;
}

export function Filters({
  items,
  selected,
  onSelect,
  label,
}: FiltersProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex flex-wrap gap-2"
    >
      {items.map((item) => {
        const isSelected = item === selected;

        return (
          <button
            key={item}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(item)}
            className={`${button} ${
              isSelected
                ? 'border-accent/60 bg-raised text-accent'
                : 'text-muted'
            }`}
          >
            {item}
          </button>
        );
      })}
    </div>
  );
}

// Expandable disclosure component
interface DisclosureProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

export function Disclosure({
  title,
  children,
  defaultOpen = false,
}: DisclosureProps) {
  return (
    <details
      open={defaultOpen}
      className={`${panel} group overflow-hidden`}
    >
      <summary
        className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-3 rounded-panel px-4 py-3 font-semibold transition hover:bg-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-details-marker]:hidden"
      >
        <span>{title}</span>

        <ChevronDown
          size={18}
          className="shrink-0 text-accent transition-transform duration-300 group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>

      <div className="border-t border-line px-4 py-4 text-sm leading-relaxed text-muted">
        {children}
      </div>
    </details>
  );
}

// Technology and skill tags
interface TagsProps {
  items: readonly string[];
}

export function Tags({ items }: TagsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-md border border-line bg-raised/50 px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-accent/50 hover:text-foreground"
        >
          {item}
        </span>
      ))}
    </div>
  );
}
