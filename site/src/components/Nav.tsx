import type { MouseEvent } from 'react';
import { Moon, Sun } from 'lucide-react';
import { Button, useUnikitTheme } from '@unikit-bridge/ui';
import { useI18n } from '../i18n';
import { useRouter } from '../router';
import { DOCS_PATH, GITHUB_URL } from '../site';
import { FamilyHeader } from './family-header';

function isPlainClick(event: MouseEvent<HTMLAnchorElement>) {
  return !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0;
}

export function Nav() {
  const { lang, setLang, t } = useI18n();
  const { colorScheme, toggleColorScheme } = useUnikitTheme();
  const { page, goHome, goDocs } = useRouter();

  const handleHomeNav = (hash?: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    goHome(hash);
  };

  const handleDocsNav = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    goDocs('overview');
  };

  return (
    <FamilyHeader
      brand={
        <a href="/" onClick={handleHomeNav('#top')}>
          <img src="/favicon.svg" width="30" height="30" alt="" />
          scriptca
        </a>
      }
      links={[
        { href: '/#demo', label: t.nav.demo, onNavigate: handleHomeNav('#demo') },
        { href: '/#usage', label: t.nav.usage, onNavigate: handleHomeNav('#usage') },
        { href: '/#benchmarks', label: t.nav.bench, onNavigate: handleHomeNav('#benchmarks') },
        { href: '/#hosts', label: t.nav.hosts, onNavigate: handleHomeNav('#hosts') },
        { href: DOCS_PATH, label: t.nav.docs, active: page === 'docs', onNavigate: handleDocsNav },
      ]}
      github={GITHUB_URL}
      labels={t.nav}
    >
      <Button
        variant="outline"
        size="sm"
        onPress={() => setLang(lang === 'ko' ? 'en' : 'ko')}
        aria-label={t.nav.langAria}
        className="px-2 font-mono"
      >
        {lang === 'ko' ? 'EN' : '한국어'}
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onPress={toggleColorScheme}
        aria-label={colorScheme === 'dark' ? t.nav.themeDarkAria : t.nav.themeLightAria}
      >
        {colorScheme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
      </Button>
    </FamilyHeader>
  );
}
