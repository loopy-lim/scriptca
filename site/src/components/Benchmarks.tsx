import { lazy, Suspense } from 'react';
import { ArrowUpRight, FlaskConical, Gauge } from 'lucide-react';

import { recordedBenchmarks } from '../demo/recordedBenchmarks';
import { useI18n } from '../i18n';
import { GITHUB_URL } from '../site';
import { DemoErrorBoundary, DemoLoading } from './LiveDemo';
import { Section } from './Section';
import { TimingBars } from './TimingBars';

const PerformanceDemos = lazy(() => import('./PerformanceDemos'));
const browserFindings = `${GITHUB_URL}/blob/main/docs/research/2026-11-16-wasm-vs-js-engine-findings.md`;
const measurementGuide = `${GITHUB_URL}/tree/main/site#wasm-performance`;

export function Benchmarks() {
  const { t } = useI18n();
  const copy = t.bench;
  const timing = recordedBenchmarks.recursion;

  return (
    <Section id="benchmarks" title={copy.title} sub={copy.sub}>
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <section aria-labelledby="live-benchmark-title" className="min-w-0 rounded-xl border border-border bg-card">
          <header className="flex items-start gap-3 border-b border-border p-4 sm:p-5">
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-site-band text-[var(--family-blue)]">
              <FlaskConical aria-hidden="true" className="size-4" />
            </span>
            <div>
              <h3 id="live-benchmark-title" className="text-sm font-semibold">{copy.tryLive}</h3>
              <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{copy.liveNote}</p>
            </div>
          </header>
          <div className="p-4 sm:p-5">
            <DemoErrorBoundary>
              <Suspense fallback={<DemoLoading />}><PerformanceDemos /></Suspense>
            </DemoErrorBoundary>
          </div>
        </section>

        <aside className="grid min-w-0 gap-3">
          <figure className="rounded-xl border border-border bg-card p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold">{copy.signal.title}</h3>
              <span className="font-mono text-xs text-muted-foreground">M1 Max · Chrome 158</span>
            </div>
            <div className="mt-4"><TimingBars timings={recordedBenchmarks.signal} /></div>
            <figcaption className="mt-4 text-xs leading-relaxed text-muted-foreground">{t.hero.proofNote}</figcaption>
          </figure>
          <article className="rounded-xl border border-border bg-card p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <Gauge aria-hidden="true" className="size-4 shrink-0 text-[var(--family-blue)]" />{copy.recursion.title}
              </h3>
              <span className="rounded-full bg-site-band px-2.5 py-1 font-mono text-xs font-medium text-[var(--family-blue)]">
                WASM {(timing.js / timing.wasm).toFixed(2)}×
              </span>
            </div>
            <div className="mt-4"><TimingBars timings={timing} /></div>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{copy.recursion.scope}</p>
          </article>
          <div className="rounded-xl border border-border bg-muted/30 p-4 sm:p-5">
            <h3 className="text-sm font-semibold">{copy.caveatTitle}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{copy.caveat}</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs">
              <a href={measurementGuide} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline underline-offset-4">
                {copy.method}<ArrowUpRight aria-hidden="true" className="size-3.5" />
              </a>
              <a href={browserFindings} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline underline-offset-4">
                {copy.browserEvidence}<ArrowUpRight aria-hidden="true" className="size-3.5" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </Section>
  );
}
