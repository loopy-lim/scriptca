import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { DOC_TOPIC_IDS, type DocTopicId } from './docs/content';
import { DOCS_PATH } from './site';

export type PageKind = 'home' | 'docs';

type RouteState = {
  page: PageKind;
  topic: DocTopicId;
};

function isDocTopic(value: string | null): value is DocTopicId {
  return value !== null && (DOC_TOPIC_IDS as readonly string[]).includes(value);
}

function parseLocation(): RouteState {
  if (typeof window === 'undefined') return { page: 'home', topic: 'overview' };
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const isDocs = path === '/docs' || path === '/docs.html';
  const rawTopic = new URLSearchParams(window.location.search).get('topic');
  const topic: DocTopicId = isDocTopic(rawTopic) ? rawTopic : 'overview';
  return { page: isDocs ? 'docs' : 'home', topic };
}

type RouterContextValue = RouteState & {
  goHome: (hash?: string) => void;
  goDocs: (topic?: DocTopicId) => void;
};

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<RouteState>(parseLocation);

  useEffect(() => {
    const onPopState = () => setRoute(parseLocation());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const goHome = useCallback((hash?: string) => {
    const cleanHash = hash ? (hash.startsWith('#') ? hash : `#${hash}`) : '';
    const nextUrl = `/${cleanHash}`;
    if (window.location.pathname !== '/' || window.location.search !== '' || window.location.hash !== cleanHash) {
      window.history.pushState(null, '', nextUrl);
    }
    setRoute({ page: 'home', topic: 'overview' });
    requestAnimationFrame(() => {
      if (cleanHash && cleanHash !== '#top') {
        const target = document.querySelector<HTMLElement>(cleanHash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  }, []);

  const goDocs = useCallback((topic: DocTopicId = 'overview') => {
    const nextUrl = topic === 'overview' ? DOCS_PATH : `${DOCS_PATH}?topic=${topic}`;
    if (window.location.pathname + window.location.search !== nextUrl) {
      window.history.pushState(null, '', nextUrl);
    }
    setRoute({ page: 'docs', topic });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <RouterContext.Provider value={{ ...route, goHome, goDocs }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used inside RouterProvider');
  return ctx;
}
