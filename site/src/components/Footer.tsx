import type { MouseEvent } from 'react';
import { useI18n } from '../i18n';
import { useRouter } from '../router';
import {
  DOCS_PATH,
  GITHUB_URL,
  SITE_URL,
  UNIKIT_ENGINE_DOCS_URL,
  UNIKIT_ENGINE_URL,
  UNIKIT_URL,
} from '../site';

export function Footer() {
  const { t } = useI18n();
  const { goDocs } = useRouter();

  const openDocs = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    goDocs('overview');
  };

  return (
    <footer className="border-t border-border">
      <div className="site-shell py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <img src="/favicon.svg" alt="" width="28" height="28" />
              <span className="font-semibold tracking-tight">scriptca</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{t.footer.tagline}</p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <a
              href={DOCS_PATH}
              onClick={openDocs}
              className="text-muted-foreground web:transition-colors web:hover:text-foreground"
            >
              {t.footer.links.docs}
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground web:transition-colors web:hover:text-foreground"
            >
              {t.footer.links.github}
            </a>
            <a
              href={`${GITHUB_URL}/blob/main/BENCHMARK.md`}
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground web:transition-colors web:hover:text-foreground"
            >
              {t.footer.links.benchmarks}
            </a>
            <a
              href={UNIKIT_URL}
              className="text-muted-foreground web:transition-colors web:hover:text-foreground"
            >
              {t.footer.links.unikit}
            </a>
            <a
              href={UNIKIT_ENGINE_URL}
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground web:transition-colors web:hover:text-foreground"
            >
              {t.footer.links.engine}
            </a>
            <a
              href={UNIKIT_ENGINE_DOCS_URL}
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground web:transition-colors web:hover:text-foreground"
            >
              {t.footer.links.engineDocs}
            </a>
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer.license}</p>
          <p className="font-mono">{SITE_URL.replace('https://', '')}</p>
        </div>
      </div>
    </footer>
  );
}
