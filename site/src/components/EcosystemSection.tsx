import type { MouseEvent } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

import { useI18n } from '../i18n';
import { useRouter } from '../router';
import { DOCS_PATH, UNIKIT_ENGINE_DOCS_URL, UNIKIT_ENGINE_URL } from '../site';

export function EcosystemSection() {
  const { t } = useI18n();
  const { goDocs } = useRouter();
  const copy = t.ecosystem;

  const openTopic = (topic: 'overview' | 'unikit-engine') => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    goDocs(topic);
  };

  return (
    <section id="ecosystem" aria-labelledby="ecosystem-title" className="border-t border-border bg-site-band py-12 md:py-16">
      <div className="site-shell">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[var(--family-blue)]">{copy.eyebrow}</p>
          <h2 id="ecosystem-title" className="mt-1.5 text-[clamp(1.5rem,2.4vw,2.1rem)] leading-[1.3] font-bold tracking-[-.04em]">
            {copy.title}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">{copy.sub}</p>
        </div>

        <div className="mt-7 grid divide-y divide-border overflow-hidden rounded-xl border border-border bg-card md:grid-cols-2 md:divide-x md:divide-y-0">
          <article className="flex flex-col justify-between p-5 sm:p-6">
            <div>
              <span className="inline-block rounded border border-border bg-muted/50 px-2 py-0.5 font-mono text-[11px] font-medium text-muted-foreground">
                {copy.scriptcaBadge}
              </span>
              <h3 className="mt-3 text-lg font-bold tracking-tight">{copy.scriptcaTitle}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy.scriptcaBody}</p>
            </div>
            <div className="mt-5 border-t border-border pt-3">
              <a
                href={DOCS_PATH}
                onClick={openTopic('overview')}
                className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[var(--family-blue)] underline-offset-4 web:hover:underline"
              >
                {copy.scriptcaAction}
                <ArrowRight size={15} aria-hidden />
              </a>
            </div>
          </article>

          <article className="flex flex-col justify-between p-5 sm:p-6">
            <div>
              <span className="inline-block rounded border border-[var(--family-blue)]/30 bg-site-band px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--family-blue)]">
                {copy.engineBadge}
              </span>
              <h3 className="mt-3 text-lg font-bold tracking-tight">{copy.engineTitle}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy.engineBody}</p>
              <p className="mt-3 border-l-2 border-[var(--family-blue)] pl-3 text-xs leading-relaxed text-muted-foreground">
                {copy.engineDisclaimer}
              </p>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-3">
              <a
                href={UNIKIT_ENGINE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-[var(--family-blue)] underline-offset-4 web:hover:underline"
              >
                {copy.engineProductLink}
                <ArrowUpRight size={15} aria-hidden />
              </a>
              <a
                href={UNIKIT_ENGINE_DOCS_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-10 items-center gap-1 text-sm font-medium text-foreground underline-offset-4 web:hover:underline"
              >
                {copy.engineDocsLink}
                <ArrowUpRight size={15} aria-hidden />
              </a>
              <a
                href={`${DOCS_PATH}?topic=unikit-engine`}
                onClick={openTopic('unikit-engine')}
                className="inline-flex min-h-10 items-center gap-1 text-xs font-medium text-muted-foreground underline-offset-4 web:hover:text-foreground web:hover:underline"
              >
                {copy.engineBoundaryLink}
                <ArrowRight size={13} aria-hidden />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
