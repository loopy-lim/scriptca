import { ArrowDown, ArrowRight, Timer } from 'lucide-react';

import { recordedBenchmarks } from '../demo/recordedBenchmarks';
import { useI18n } from '../i18n';
import { TimingBars } from './TimingBars';

function HeroBenchmark() {
  const { t } = useI18n();
  const timing = recordedBenchmarks.signal;

  return (
    <figure aria-labelledby="hero-benchmark-title" className="benchmark-proof min-w-0 overflow-hidden rounded-2xl">
      <header className="proof-rule flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3.5 sm:px-6">
        <span className="flex items-center gap-2 text-sm font-semibold"><Timer aria-hidden="true" className="size-4 text-stage-accent" />{t.hero.proofLabel}</span>
        <span className="font-mono text-xs text-stage-muted">M1 Max · Chrome 158</span>
      </header>
      <div className="px-5 py-5 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p id="hero-benchmark-title" className="text-sm font-medium text-stage-muted">{t.bench.signal.title}</p>
            <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2 font-mono tabular-nums text-stage-accent">
              <span className="text-[clamp(2.8rem,8vw,4.5rem)] leading-none font-semibold tracking-tighter">{(timing.js / timing.wasm).toFixed(2)}×</span>
              <span className="text-xs font-medium">{t.hero.wasmWins}</span>
            </p>
          </div>
          <code className="max-w-full rounded-md bg-stage-track px-2 py-1 text-[11px] text-stage-muted">integrateSignal()</code>
        </div>
        <div className="mt-6"><TimingBars timings={timing} onStage /></div>
      </div>
      <figcaption className="proof-rule border-t px-5 py-3.5 text-xs leading-relaxed text-stage-muted sm:px-6">
        {t.hero.proofNote}
      </figcaption>
    </figure>
  );
}

export function Hero() {
  const { t } = useI18n();
  return (
    <section id="top" className="compute-stage relative isolate overflow-hidden">
      <div aria-hidden="true" className="stage-drafting absolute inset-0 -z-10" />
      <div className="site-shell grid items-center gap-8 py-11 sm:gap-10 sm:py-16 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-14 lg:py-20">
        <div className="min-w-0">
          <p className="flex items-center gap-2.5 font-mono text-xs tracking-wider text-stage-muted">
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-stage-accent" />{t.hero.eyebrow}
          </p>
          <h1 className="mt-5 text-[clamp(2.25rem,5.5vw,4.4rem)] leading-[1.1] font-semibold tracking-[-.055em]">
            {t.hero.title1}<br /><span className="text-stage-highlight">{t.hero.title2}</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-stage-muted md:text-lg">{t.hero.sub}</p>
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <a href="#benchmarks" className="stage-action inline-flex min-h-12 items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold">
              {t.hero.ctaPrimary}<ArrowDown aria-hidden="true" className="size-4" />
            </a>
            <a href="#demo" className="stage-secondary inline-flex min-h-12 items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium">
              {t.hero.ctaSecondary}<ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
        <HeroBenchmark />
      </div>
    </section>
  );
}
