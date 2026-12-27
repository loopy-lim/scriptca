import type { ReactNode } from 'react';

import { cn } from '@unikit-bridge/ui';

type SectionProps = {
  id: string;
  title: string;
  sub?: string;
  headerRight?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function Section({ id, title, sub, headerRight, children, className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('border-t border-border py-12 md:py-18', className)}
    >
      <div className="site-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              id={`${id}-title`}
              className="text-[clamp(1.65rem,2.6vw,2.35rem)] leading-[1.3] font-bold tracking-[-.045em]"
            >
              {title}
            </h2>
            {sub ? <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{sub}</p> : null}
          </div>
          {headerRight ? <div className="shrink-0 self-start md:self-auto">{headerRight}</div> : null}
        </div>
        <div className="mt-7 md:mt-9">{children}</div>
      </div>
    </section>
  );
}
