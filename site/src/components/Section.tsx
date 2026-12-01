import type { ReactNode } from 'react';

import { cn } from '@unikit-bridge/ui';

type SectionProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  sub?: string;
  headerRight?: ReactNode;
  children: ReactNode;
  className?: string;
};

/** Shared page rhythm: hairline divider, eyebrow label, title, lede, content. */
export function Section({
  id,
  index,
  eyebrow,
  title,
  sub,
  headerRight,
  children,
  className,
}: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn('border-t border-border py-12 md:py-18', className)}>
      <div className="site-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-compute">
              {index} <span aria-hidden="true">/</span> {eyebrow}
            </p>
            <h2 id={`${id}-title`} className="mt-2.5 text-[clamp(1.9rem,3.5vw,3rem)] leading-[1.14] font-semibold tracking-[-.045em]">{title}</h2>
            {sub ? <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{sub}</p> : null}
          </div>
          {headerRight ? (
            <div className="shrink-0 self-start md:self-auto">{headerRight}</div>
          ) : null}
        </div>
        <div className="mt-7 md:mt-9">{children}</div>
      </div>
    </section>
  );
}
