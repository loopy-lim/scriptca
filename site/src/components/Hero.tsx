import { useState, type MouseEvent } from 'react';
import { ArrowRight, CirclePlay, Terminal } from 'lucide-react';
import { cn } from '@unikit-bridge/ui';

import { useImagePreset } from '../demo/image-preset';
import spec from '../demo/image-presets.json';
import { highlightCode } from '../highlight';
import { useI18n } from '../i18n';
import { useRouter } from '../router';
import { DOCS_PATH, UNIKIT_URL } from '../site';
import { CopyCode } from './CodeBlock';
import './family.css';
import './playground.css';

function HeroWorkbench() {
  const { t } = useI18n();
  const wb = t.hero.workbench;
  const [tabId, setTabId] = useState(wb.tabs[0].id);
  const { index, setIndex, preset } = useImagePreset();
  const presetNames = t.demo.tabs.image.presets;
  const activeTab = wb.tabs.find((item) => item.id === tabId) ?? wb.tabs[0];

  return (
    <div className="hero-workbench min-w-0" aria-label={wb.label}>
      <div className="hero-workbench-code">
        <div className="hero-workbench-tabs" role="tablist" aria-label={wb.label}>
          {wb.tabs.map((tab) => {
            const selected = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setTabId(tab.id)}
                className="hero-workbench-tab font-mono"
              >
                {tab.label}
              </button>
            );
          })}
          <span className="ml-auto hidden shrink-0 rounded bg-[#ffffff14] px-2 py-0.5 font-mono text-[11px] text-[#94b8ff] sm:inline">
            {activeTab.badge}
          </span>
        </div>

        <pre className="overflow-x-auto px-4 py-4 font-mono text-[12px] leading-[1.7] whitespace-pre-wrap [overflow-wrap:anywhere] sm:px-5 sm:text-[13px]">
          <code dangerouslySetInnerHTML={{ __html: highlightCode(activeTab.code, 'ts') }} />
        </pre>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#ffffff1c] bg-[#0f1320] px-4 py-1.5 font-mono text-xs text-[#a5b1cf] sm:px-5">
          <span className="inline-flex min-w-0 items-center gap-2 truncate">
            <span className="text-[#83e6bc]" aria-hidden>$</span>
            <code className="truncate text-[#e0e7ff]">{wb.buildCmd}</code>
          </span>
          <CopyCode code={wb.buildCmd} />
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-border bg-card p-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-4">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={() => setIndex((index + 1) % spec.presets.length)}
            aria-label={`${t.hero.nextImage}: ${presetNames[preset.id as keyof typeof presetNames]}`}
            className="group relative h-14 w-24 shrink-0 cursor-pointer overflow-hidden rounded-md border border-border bg-muted focus-visible:outline-2 focus-visible:outline-[var(--family-blue)]"
          >
            <img
              src={`${import.meta.env.BASE_URL}image-demo/${preset.id}.png`}
              alt={presetNames[preset.id as keyof typeof presetNames]}
              width="96"
              height="54"
              className="h-full w-full object-cover transition-transform duration-150 group-hover:scale-105"
            />
          </button>
          <div className="min-w-0">
            <p className="font-mono text-[11px] text-muted-foreground">{wb.previewLabel}</p>
            <div className="mt-1.5 flex flex-wrap gap-1" role="group" aria-label={t.demo.tabs.image.presetLabel}>
              {spec.presets.map(({ id }, presetIdx) => {
                const active = presetIdx === index;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setIndex(presetIdx)}
                    className={cn(
                      'min-h-7 cursor-pointer rounded border px-2 py-0.5 text-[11px] font-medium web:transition-colors',
                      active
                        ? 'border-[#3056f5] bg-[#3056f5] text-white'
                        : 'border-border bg-background text-muted-foreground web:hover:text-foreground',
                    )}
                  >
                    {presetNames[id as keyof typeof presetNames]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <a
          href="#demo"
          className="inline-flex min-h-10 shrink-0 items-center gap-1.5 text-xs font-semibold text-[var(--family-blue)] underline-offset-4 web:hover:underline"
        >
          {wb.verifyLink}
          <ArrowRight size={14} aria-hidden />
        </a>
      </div>
    </div>
  );
}

export function Hero() {
  const { t } = useI18n();
  const { goDocs } = useRouter();

  const openQuickstart = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    goDocs('quickstart');
  };

  return (
    <section id="top" className="family-hero">
      <div className="family-copy min-w-0">
        <a href={UNIKIT_URL} className="family-source font-mono">
          <Terminal size={18} aria-hidden /> UniKit <span>TypeScript · WASM · Native</span>
        </a>
        <h1>
          {t.hero.title1}
          <em>{t.hero.title2}</em>
        </h1>
        <p>{t.hero.sub}</p>
        <div className="family-actions">
          <a href={`${DOCS_PATH}?topic=quickstart`} onClick={openQuickstart}>
            {t.hero.primaryCta} <ArrowRight size={18} aria-hidden />
          </a>
          <a href="#demo">
            <CirclePlay size={18} aria-hidden />
            {t.hero.pixels}
          </a>
        </div>
        <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-4 font-mono text-xs text-muted-foreground" role="list">
          {t.hero.facts.map((fact) => (
            <li key={fact} className="inline-flex items-center gap-2">
              <span aria-hidden className="size-1.5 rounded-full bg-[var(--family-blue)]" />
              {fact}
            </li>
          ))}
        </ul>
      </div>
      <HeroWorkbench />
    </section>
  );
}
