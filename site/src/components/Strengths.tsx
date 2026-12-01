import { ArrowUpRight, FileCheck, GitBranch, Layers, Plug, Zap } from 'lucide-react';

import { useI18n } from '../i18n';
import { GITHUB_URL } from '../site';
import { Section } from './Section';

const evidence = [
  { icon: Layers, href: '#demo' },
  { icon: FileCheck, href: `${GITHUB_URL}#zero-config` },
  { icon: Plug, href: `${GITHUB_URL}#zero-changes-the-drop-in` },
  { icon: GitBranch, href: `${GITHUB_URL}#contract-gate-ci` },
  { icon: Zap, href: `${GITHUB_URL}/blob/main/docs/getting-started.md` },
] as const;

export function Strengths() {
  const { t } = useI18n();
  const copy = t.strengths;

  return (
    <Section id="why" index="03" eyebrow={copy.eyebrow} title={copy.title} sub={copy.sub}>
      <ul className="divide-y divide-border border-y border-border">
        {evidence.map(({ icon: Icon, href }, index) => {
          const item = copy.items[index];
          return (
            <li key={href} className="grid min-w-0 gap-y-2 py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)] sm:gap-x-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)_minmax(0,.65fr)] lg:items-center">
              <h3 className="flex items-center gap-3 text-base font-semibold tracking-tight">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-site-band text-compute"><Icon aria-hidden="true" className="size-4" /></span>
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              <a href={href} className="inline-flex min-h-11 w-fit items-center gap-1.5 text-sm font-medium text-compute underline-offset-4 web:hover:underline sm:col-start-2 lg:col-start-auto lg:justify-self-end">
                {item.link}<ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
              </a>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
