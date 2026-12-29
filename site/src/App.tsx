import { useEffect } from 'react';

import { ImagePresetProvider } from './demo/image-preset';
import { Benchmarks } from './components/Benchmarks';
import { DocsPage } from './components/DocsPage';
import { EcosystemSection } from './components/EcosystemSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HostMatrix } from './components/HostMatrix';
import { LiveDemo } from './components/LiveDemo';
import { Nav } from './components/Nav';
import { Strengths } from './components/Strengths';
import { Usage } from './components/Usage';
import { useI18n } from './i18n';
import { RouterProvider, useRouter } from './router';

function SiteShell() {
  const { page } = useRouter();
  const { t } = useI18n();

  useEffect(() => {
    document.title = page === 'docs' ? t.meta.docsTitle : t.meta.title;
  }, [page, t.meta.docsTitle, t.meta.title]);

  return (
    <>
      <Nav />
      <main id="main-content" tabIndex={-1}>
        {page === 'docs' ? (
          <DocsPage />
        ) : (
          <>
            <ImagePresetProvider>
              <Hero />
              <LiveDemo />
            </ImagePresetProvider>
            <Usage />
            <Benchmarks />
            <Strengths />
            <HostMatrix />
            <EcosystemSection />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <SiteShell />
    </RouterProvider>
  );
}
