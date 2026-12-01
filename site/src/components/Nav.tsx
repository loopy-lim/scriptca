import { useRef } from 'react';
import { ArrowRight, Menu, Moon, Sun } from 'lucide-react';

import { Button, useUnikitTheme } from '@unikit-bridge/ui';

import { useI18n } from '../i18n';
import { DOCS_URL, GITHUB_URL } from '../site';

/** lucide v1 dropped brand glyphs — the GitHub mark, inline (links to GitHub). */
function GithubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

/** Sticky top bar: brand, section anchors, language + theme toggles. */

const anchorClass = 'inline-flex min-h-11 items-center rounded-md px-2 text-sm font-medium text-muted-foreground web:hover:text-foreground';
const utilClass = 'min-h-11 min-w-11 cursor-pointer border border-border bg-background web:hover:bg-muted';

export function Nav() {
  const { lang, setLang, t } = useI18n();
  const { colorScheme, toggleColorScheme } = useUnikitTheme();
  const menu = useRef<HTMLDetailsElement>(null);
  const links = [
    { hash: '#benchmarks', label: t.nav.bench },
    { hash: '#demo', label: t.nav.demo },
    { hash: '#why', label: t.nav.why },
    { hash: '#hosts', label: t.nav.hosts },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <a href="#main-content" className="site-skip rounded-lg border bg-background px-4 py-2 font-medium">{t.nav.skip}</a>
      <div className="site-shell flex min-h-16 items-center justify-between gap-2">
        <a href="#top" className="inline-flex min-h-11 shrink-0 items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-lg bg-foreground font-mono text-xs font-semibold text-background">sc</span>
          <span className="text-xl font-semibold tracking-tight">scriptca</span>
        </a>
        <nav aria-label={t.nav.mainLabel} className="hidden items-center gap-3 lg:flex">
          {links.map(({ hash, label }) => <a key={hash} href={hash} className={anchorClass}>{label}</a>)}
        </nav>
        <div className="flex min-w-0 items-center gap-2">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            aria-label={t.nav.github}
            className={`hidden items-center justify-center rounded-md text-muted-foreground sm:inline-flex ${utilClass}`}
          >
            <GithubMark className="size-4" />
          </a>
          <Button
            variant="ghost"
            size="sm"
            onPress={() => setLang(lang === 'ko' ? 'en' : 'ko')}
            aria-label={t.nav.langAria}
            className={`px-2 font-mono ${utilClass}`}
          >
            {lang === 'ko' ? 'EN' : '한국어'}
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onPress={toggleColorScheme}
            aria-label={colorScheme === 'dark' ? t.nav.themeDarkAria : t.nav.themeLightAria}
            className={utilClass}
          >
            {colorScheme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>
          <details ref={menu} className="mobile-nav relative lg:hidden" onKeyDown={(event) => {
            if (event.key === 'Escape' && menu.current?.open) {
              menu.current.open = false;
              menu.current.querySelector('summary')?.focus();
            }
          }}>
            <summary className={`inline-flex cursor-pointer items-center justify-center rounded-md ${utilClass}`} aria-label={t.nav.menu}>
              <Menu aria-hidden="true" className="size-4" />
            </summary>
            <nav aria-label={t.nav.menu} className="absolute right-0 top-[calc(100%+.5rem)] grid w-48 rounded-xl border border-border bg-popover p-2 shadow-lg">
              {[...links, { hash: '#usage', label: t.nav.usage }, { hash: DOCS_URL, label: t.nav.docs }].map(({ hash, label }) => (
                <a key={hash} href={hash} className={anchorClass} onClick={(event) => {
                  if (!menu.current) return;
                  menu.current.open = false;
                  if (hash.startsWith('#') && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                    // Let native fragment navigation update history and scroll first.
                    requestAnimationFrame(() => {
                      const target = document.querySelector<HTMLElement>(`${hash} h2`);
                      if (target) {
                        target.tabIndex = -1;
                        target.focus({ preventScroll: true });
                      }
                    });
                  } else if (event.metaKey || event.ctrlKey) menu.current.querySelector('summary')?.focus();
                }}>{label}</a>
              ))}
            </nav>
          </details>
          <a href="#usage" className="hidden min-h-11 items-center gap-2 whitespace-nowrap rounded-md bg-primary px-3 text-sm font-semibold text-primary-foreground web:hover:opacity-90 sm:inline-flex">
            {t.nav.usage}<ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
