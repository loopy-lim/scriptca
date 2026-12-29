import type { MouseEvent } from 'react';
import { ArrowRight, FileCheck, GitBranch, Layers, Plug, Zap } from 'lucide-react';

import type { DocTopicId } from '../docs/content';
import { useI18n } from '../i18n';
import { useRouter } from '../router';
import { DOCS_PATH } from '../site';
import { Section } from './Section';

const evidence: readonly (
  | { icon: typeof Layers; kind: 'hash'; href: string }
  | { icon: typeof FileCheck; kind: 'topic'; topic: DocTopicId }
)[] = [
  { icon: Layers, kind: 'hash', href: '#demo' },
  { icon: FileCheck, kind: 'topic', topic: 'core-abi' },
  { icon: Plug, kind: 'topic', topic: 'hosts' },
  { icon: GitBranch, kind: 'topic', topic: 'ci-contracts' },
  { icon: Zap, kind: 'topic', topic: 'quickstart' },
];

export function Strengths() {
  const { t } = useI18n();
  const { goDocs } = useRouter();
  const copy = t.strengths;

  const openTopic = (topic: DocTopicId) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    goDocs(topic);
  };

  return (
    <Section id="why" title={copy.title} sub={copy.sub}>
      <ul className="divide-y divide-border border-y border-border">
        {evidence.map((entry, index) => {
          const Icon = entry.icon;
          const item = copy.items[index];
          const href = entry.kind === 'hash' ? entry.href : `${DOCS_PATH}?topic=${entry.topic}`;
          return (
            <li
              key={href}
              className="grid min-w-0 gap-y-2 py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)] sm:gap-x-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)_minmax(0,.65fr)] lg:items-center"
            >
              <h3 className="flex items-center gap-3 text-base font-semibold tracking-tight">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-site-band text-[var(--family-blue)]">
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              <a
                href={href}
                onClick={entry.kind === 'topic' ? openTopic(entry.topic) : undefined}
                className="inline-flex min-h-11 w-fit items-center gap-1.5 text-sm font-medium text-[var(--family-blue)] underline-offset-4 web:hover:underline sm:col-start-2 lg:col-start-auto lg:justify-self-end"
              >
                {item.link}
                <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
              </a>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
