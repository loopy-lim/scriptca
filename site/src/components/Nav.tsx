import { Moon, Sun } from 'lucide-react';
import { Button, useUnikitTheme } from '@unikit-bridge/ui';
import { useI18n } from '../i18n';
import { DOCS_URL, GITHUB_URL } from '../site';
import { FamilyHeader } from './family-header';

export function Nav() {
  const { lang, setLang, t } = useI18n();
  const { colorScheme, toggleColorScheme } = useUnikitTheme();
  return (
    <FamilyHeader
      brand={
        <a href="#top">
          <img src="/favicon.svg" width="30" height="30" alt="" />
          scriptca
        </a>
      }
      links={[
        { href: '#demo', label: t.nav.demo },
        { href: '#usage', label: t.nav.usage },
        { href: '#benchmarks', label: t.nav.bench },
        { href: '#why', label: t.nav.why },
        { href: '#hosts', label: t.nav.hosts },
        { href: DOCS_URL, label: t.nav.docs },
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
