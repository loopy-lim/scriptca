import type { MouseEvent } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';

import type { DocTopicId } from '../docs/content';
import { highlightCode } from '../highlight';
import { useI18n } from '../i18n';
import { useRouter } from '../router';
import { DOCS_PATH } from '../site';
import { CodeBlock } from './CodeBlock';
import { ScrollHint } from './ScrollHint';

export function Usage() {
  const { t } = useI18n();
  const { goDocs } = useRouter();

  const openTopic = (topic: DocTopicId) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    goDocs(topic);
  };

  return (
    <section id="usage" aria-labelledby="usage-title" tabIndex={-1} className="border-t border-border py-12 md:py-18">
      <div className="site-shell">
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <div>
            <h2 id="usage-title" className="text-[clamp(1.65rem,2.6vw,2.35rem)] leading-[1.25] font-bold tracking-[-.045em]">
              {t.hero.quickstartLabel}
            </h2>
            <p className="mt-3 max-w-lg leading-relaxed text-muted-foreground">{t.hero.quickstartNote}</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              <a
                href={`${DOCS_PATH}?topic=quickstart`}
                onClick={openTopic('quickstart')}
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[var(--family-blue)] underline underline-offset-4"
              >
                {t.usage.sourceGuide}
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <a
                href="#benchmarks"
                className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted-foreground web:transition-colors web:hover:text-foreground"
              >
                {t.usage.benchLink}
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
          <CodeBlock title="Terminal" code={t.hero.quickstart} />
        </div>

        {/* 3-step hairline workflow */}
        <div className="mt-12 border-t border-border pt-10">
          <div className="max-w-2xl">
            <h3 className="text-xl font-bold tracking-[-.03em]">{t.usage.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.usage.sub}</p>
          </div>
          <ol className="mt-6 grid grid-cols-1 divide-y divide-border border-y border-border md:grid-cols-3 md:divide-x md:divide-y-0">
            {t.usage.steps.map((step, index) => (
              <li key={step.title} className="flex min-w-0 flex-col py-5 md:px-5 md:first:pl-0 md:last:pr-0">
                <p className="font-mono text-xs font-semibold tabular-nums text-[var(--family-blue)]">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h4 className="mt-2 text-base font-semibold tracking-tight">{step.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                <ScrollHint className="mt-auto pt-4">
                  <code
                    className="block overflow-x-auto rounded-md border border-border bg-muted/40 px-2.5 py-2 font-mono text-xs whitespace-nowrap"
                    dangerouslySetInnerHTML={{ __html: highlightCode(step.code, step.lang) }}
                  />
                </ScrollHint>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-xs text-muted-foreground">{t.usage.stepsNote}</p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="border-t border-border pt-5">
              <h4 className="text-sm font-semibold tracking-tight">{t.usage.goodTitle}</h4>
              <ul className="mt-3 grid gap-2 text-sm leading-relaxed text-muted-foreground">
                {t.usage.goodItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-[var(--family-blue)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-border pt-5">
              <h4 className="text-sm font-semibold tracking-tight">{t.usage.badTitle}</h4>
              <ul className="mt-3 grid gap-2 text-sm leading-relaxed text-muted-foreground">
                {t.usage.badItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <X className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{t.usage.badHint}</p>
            </div>
          </div>
        </div>

        {/* Task-oriented docs entry grid */}
        <div className="mt-12 border-t border-border pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold tracking-[-.03em]">{t.usage.tasksTitle}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{t.usage.tasksSub}</p>
            </div>
            <a
              href={DOCS_PATH}
              onClick={openTopic('overview')}
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[var(--family-blue)] underline-offset-4 web:hover:underline"
            >
              {t.usage.tasksAll}
              <ArrowRight size={15} aria-hidden />
            </a>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {t.usage.tasks.map((task) => (
              <a
                key={task.topic}
                href={`${DOCS_PATH}?topic=${task.topic}`}
                onClick={openTopic(task.topic)}
                className="group flex flex-col justify-between rounded-lg border border-border bg-card p-4 web:transition-colors web:hover:border-[var(--family-blue)]"
              >
                <div>
                  <span className="inline-flex w-full items-center justify-between gap-2 text-sm font-semibold text-foreground">
                    {task.title}
                    <ArrowRight size={15} aria-hidden className="shrink-0 text-[var(--family-blue)]" />
                  </span>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{task.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
