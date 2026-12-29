import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, ExternalLink, Search, Terminal } from 'lucide-react';
import { cn } from '@unikit-bridge/ui';

import { DOC_TOPICS, type DocCallout, type DocCodeSample, type DocNextAction, type DocTopic, type DocTopicId } from '../docs/content';
import { highlightCode } from '../highlight';
import { useI18n } from '../i18n';
import { useRouter } from '../router';
import { GITHUB_DOCS_URL, GITHUB_URL } from '../site';
import { CopyCode } from './CodeBlock';
import { TargetRouter } from './TargetRouter';

function DocsCodeBlock({ sample }: { sample: DocCodeSample }) {
  return (
    <div className="docs-code my-4 overflow-hidden rounded-lg border border-border">
      <div className="docs-code-head flex min-h-10 items-center justify-between gap-2 px-3.5 py-1.5">
        <span className="inline-flex min-w-0 items-center gap-2 font-mono text-xs">
          <Terminal size={14} aria-hidden className="shrink-0 text-[#94b8ff]" />
          <span className="truncate">{sample.title}</span>
        </span>
        <CopyCode key={sample.code} code={sample.code} />
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere]">
        <code dangerouslySetInnerHTML={{ __html: highlightCode(sample.code, sample.lang) }} />
      </pre>
    </div>
  );
}

function DocsCalloutBox({ callout, onSelectTopic }: { callout: DocCallout; onSelectTopic: (topic: DocTopicId) => void }) {
  return (
    <aside
      className={cn(
        'my-5 rounded-lg border border-border border-l-[3px] px-4 py-3.5 text-sm leading-relaxed',
        callout.tone === 'boundary'
          ? 'border-l-[var(--family-blue)] bg-site-band'
          : 'border-l-foreground bg-muted/40',
      )}
    >
      <p className="font-semibold text-foreground">{callout.title}</p>
      <p className="mt-1.5 text-muted-foreground">{callout.body}</p>
      {callout.links && callout.links.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
          {callout.links.map((link) =>
            link.topic ? (
              <button
                key={link.label}
                type="button"
                onClick={() => onSelectTopic(link.topic!)}
                className="inline-flex min-h-9 cursor-pointer items-center gap-1 text-xs font-semibold text-[var(--family-blue)] underline-offset-4 web:hover:underline"
              >
                {link.label}
                <ArrowRight size={13} aria-hidden />
              </button>
            ) : (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noreferrer' : undefined}
                className="inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-[var(--family-blue)] underline-offset-4 web:hover:underline"
              >
                {link.label}
                <ArrowUpRight size={13} aria-hidden />
              </a>
            ),
          )}
        </div>
      ) : null}
    </aside>
  );
}

function NextActionCard({
  action,
  onTopic,
  onHome,
}: {
  action: DocNextAction;
  onTopic: (topic: DocTopicId) => void;
  onHome: (hash?: string) => void;
}) {
  const baseClass =
    'group flex min-h-11 flex-col justify-between rounded-lg border border-border bg-card p-4 text-left web:transition-colors web:hover:border-[var(--family-blue)]';

  if (action.kind === 'topic') {
    return (
      <button type="button" onClick={() => onTopic(action.topic)} className={cn(baseClass, 'cursor-pointer')}>
        <span className="inline-flex items-center justify-between gap-2 text-sm font-semibold text-foreground">
          {action.label}
          <ArrowRight size={15} aria-hidden className="shrink-0 text-[var(--family-blue)]" />
        </span>
        <span className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{action.hint}</span>
      </button>
    );
  }
  if (action.kind === 'home') {
    return (
      <button type="button" onClick={() => onHome(action.hash)} className={cn(baseClass, 'cursor-pointer')}>
        <span className="inline-flex items-center justify-between gap-2 text-sm font-semibold text-foreground">
          {action.label}
          <ArrowRight size={15} aria-hidden className="shrink-0 text-[var(--family-blue)]" />
        </span>
        <span className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{action.hint}</span>
      </button>
    );
  }
  return (
    <a href={action.href} target="_blank" rel="noreferrer" className={baseClass}>
      <span className="inline-flex items-center justify-between gap-2 text-sm font-semibold text-foreground">
        {action.label}
        <ArrowUpRight size={15} aria-hidden className="shrink-0 text-[var(--family-blue)]" />
      </span>
      <span className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{action.hint}</span>
    </a>
  );
}

export function DocsPage() {
  const { lang, t } = useI18n();
  const { topic: activeId, goDocs, goHome } = useRouter();
  const [query, setQuery] = useState('');

  const topics = DOC_TOPICS[lang];
  const active: DocTopic = topics.find((item) => item.id === activeId) ?? topics[0];

  const normalizedQuery = query.trim().toLowerCase();
  const filteredTopics = useMemo(() => {
    if (!normalizedQuery) return topics;
    return topics.filter((item) => {
      const hay = [
        item.navLabel,
        item.title,
        item.lead,
        ...item.sections.flatMap((s) => [s.title, ...(s.body ?? []), ...(s.bullets ?? [])]),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(normalizedQuery);
    });
  }, [normalizedQuery, topics]);

  const workflowTopics = filteredTopics.filter((item) => item.group === 'workflow');
  const referenceTopics = filteredTopics.filter((item) => item.group === 'reference');

  const githubMarkdownHref =
    lang === 'ko' ? `${GITHUB_URL}/blob/main/docs/README.ko.md` : GITHUB_DOCS_URL;

  return (
    <div className="docs-shell">
      <header className="border-b border-border py-8 md:py-10">
        <div className="site-shell flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-medium text-[var(--family-blue)]">{t.docsPage.eyebrow}</p>
            <h1 className="mt-1.5 text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.15] font-extrabold tracking-[-.045em]">
              {t.docsPage.title}
            </h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {t.docsPage.sub}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <label className="relative flex min-w-0 flex-1 items-center sm:w-60 sm:flex-none">
              <Search size={15} aria-hidden className="pointer-events-none absolute left-3 text-muted-foreground" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.docsPage.searchPlaceholder}
                aria-label={t.docsPage.searchPlaceholder}
                className="h-10 w-full rounded-lg border border-border bg-background pr-3 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-[var(--family-blue)] focus-visible:outline-none"
              />
            </label>
            <a
              href={githubMarkdownHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-border px-3 text-xs font-medium text-muted-foreground web:transition-colors web:hover:text-foreground"
            >
              <BookOpen size={14} aria-hidden />
              {t.docsPage.markdownSource}
              <ExternalLink size={12} aria-hidden />
            </a>
          </div>
        </div>
      </header>

      <div className="site-shell py-8 md:py-11">
        {/* Mobile topic selector — mirrors UniKit family mobile docs */}
        <div className="mb-6 border-b border-border pb-5 lg:hidden">
          <div className="flex items-center gap-3">
            <label htmlFor="docs-topic-select" className="shrink-0 text-sm font-semibold">
              {t.docsPage.tocLabel}
            </label>
            <select
              id="docs-topic-select"
              value={active.id}
              onChange={(e) => goDocs(e.target.value as DocTopicId)}
              className="h-11 min-w-0 flex-1 rounded-lg border border-border bg-background px-3 text-sm font-medium text-foreground"
            >
              {topics.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.navLabel}
                </option>
              ))}
            </select>
          </div>
          {normalizedQuery ? (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {filteredTopics.length > 0 ? (
                filteredTopics.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      goDocs(item.id);
                      setQuery('');
                    }}
                    className={cn(
                      'min-h-8 cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium',
                      item.id === active.id
                        ? 'border-[var(--family-blue)] bg-site-band text-[var(--family-blue)]'
                        : 'border-border bg-background text-muted-foreground',
                    )}
                  >
                    {item.navLabel}
                  </button>
                ))
              ) : (
                <p className="text-xs text-muted-foreground">{t.docsPage.noResults}</p>
              )}
            </div>
          ) : null}
        </div>

        <div className="docs-layout">
          <aside className="docs-sidebar hidden lg:block" aria-label={t.docsPage.tocLabel}>
            <div className="sticky top-24">
              {workflowTopics.length > 0 ? (
                <ul className="grid gap-0.5" role="list">
                  {workflowTopics.map((item) => {
                    const isCurrent = item.id === active.id;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => goDocs(item.id)}
                          aria-current={isCurrent ? 'page' : undefined}
                          className={cn(
                            'flex min-h-10 w-full cursor-pointer items-center border-l-2 px-3.5 py-2 text-left text-sm web:transition-colors',
                            isCurrent
                              ? 'border-[var(--family-blue)] bg-site-band font-semibold text-foreground'
                              : 'border-transparent text-muted-foreground web:hover:border-border web:hover:text-foreground',
                          )}
                        >
                          {item.navLabel}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : null}

              {workflowTopics.length > 0 && referenceTopics.length > 0 ? (
                <hr className="my-4 border-border" />
              ) : null}

              {referenceTopics.length > 0 ? (
                <ul className="grid gap-0.5" role="list">
                  {referenceTopics.map((item) => {
                    const isCurrent = item.id === active.id;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => goDocs(item.id)}
                          aria-current={isCurrent ? 'page' : undefined}
                          className={cn(
                            'flex min-h-10 w-full cursor-pointer items-center border-l-2 px-3.5 py-2 text-left text-sm web:transition-colors',
                            isCurrent
                              ? 'border-[var(--family-blue)] bg-site-band font-semibold text-foreground'
                              : 'border-transparent text-muted-foreground web:hover:border-border web:hover:text-foreground',
                          )}
                        >
                          {item.navLabel}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : null}

              {filteredTopics.length === 0 ? (
                <p className="px-3 py-2 text-xs text-muted-foreground">{t.docsPage.noResults}</p>
              ) : null}
            </div>
          </aside>

          <article className="docs-article min-w-0 max-w-3xl">
            <p className="font-mono text-xs font-medium text-[var(--family-blue)]">{active.eyebrow}</p>
            <h2 className="mt-1.5 text-[clamp(1.6rem,2.7vw,2.25rem)] leading-[1.2] font-extrabold tracking-[-.04em]">
              {active.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">{active.lead}</p>

            {active.callout ? <DocsCalloutBox callout={active.callout} onSelectTopic={goDocs} /> : null}

            <div className="mt-8 grid gap-9">
              {active.sections.map((section) => (
                <section key={section.id} id={section.id} className="min-w-0 border-t border-border pt-7 first:border-t-0 first:pt-0">
                  <h3 className="text-lg font-bold tracking-[-.025em] text-foreground">{section.title}</h3>
                  {section.body?.map((paragraph) => (
                    <p key={paragraph} className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets ? (
                    <ul className="mt-3.5 grid gap-2.5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--family-blue)]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {section.embedTargetRouter ? (
                    <div className="mt-4">
                      <TargetRouter />
                    </div>
                  ) : null}
                  {section.table ? (
                    <div className="mt-4 overflow-x-auto rounded-lg border border-border">
                      <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-border bg-muted/40">
                            {section.table.headers.map((header) => (
                              <th key={header} className="px-3.5 py-2.5 text-xs font-semibold text-foreground">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {section.table.rows.map((row, rowIndex) => (
                            <tr key={rowIndex}>
                              {row.map((cell, cellIndex) => (
                                <td
                                  key={cellIndex}
                                  className={cn(
                                    'px-3.5 py-2.5 align-top leading-relaxed',
                                    cellIndex === 0 ? 'font-medium text-foreground' : 'text-muted-foreground',
                                  )}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                  {section.code?.map((sample) => (
                    <DocsCodeBlock key={sample.title} sample={sample} />
                  ))}
                  {section.callout ? (
                    <DocsCalloutBox callout={section.callout} onSelectTopic={goDocs} />
                  ) : null}
                </section>
              ))}
            </div>

            <footer className="mt-10 border-t border-border pt-7">
              <p className="font-mono text-xs font-medium text-muted-foreground">{t.docsPage.nextTitle}</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {active.nextActions.map((action) => (
                  <NextActionCard key={action.label} action={action} onTopic={goDocs} onHome={goHome} />
                ))}
              </div>
            </footer>
          </article>
        </div>
      </div>
    </div>
  );
}
