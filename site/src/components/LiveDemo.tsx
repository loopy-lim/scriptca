import { Component, lazy, Suspense, type MouseEvent, type ReactNode } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';

import { Button } from '@unikit-bridge/ui';

import { useI18n } from '../i18n';
import { useRouter } from '../router';
import { DOCS_PATH } from '../site';

const DemoPanels = lazy(() => import('./LiveDemoPanels'));

export class DemoErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error('[demo] core chunk failed to load:', error);
  }

  render() {
    return this.state.failed ? <DemoErrorCard /> : this.props.children;
  }
}

export function DemoLoading() {
  const { t } = useI18n();
  return (
    <div className="grid gap-6 lg:grid-cols-12" aria-busy="true" aria-label={t.demo.loading}>
      <div className="h-52 animate-pulse rounded-lg bg-muted lg:col-span-5" />
      <div className="grid gap-4 lg:col-span-7">
        <div className="h-9 w-full max-w-72 animate-pulse rounded-md bg-muted" />
        <div className="h-10 w-full animate-pulse rounded-md bg-muted" />
        <div className="h-10 w-1/2 animate-pulse rounded-md bg-muted" />
        <div className="mt-2 h-9 w-28 animate-pulse rounded-md bg-muted" />
      </div>
    </div>
  );
}

function DemoErrorCard() {
  const { t } = useI18n();
  return (
    <div className="rounded-lg border border-dashed border-border p-6">
      <p className="font-medium">{t.demo.errorTitle}</p>
      <p className="mt-1 text-sm text-muted-foreground">{t.demo.errorBody}</p>
      <Button variant="outline" onPress={() => window.location.reload()} className="mt-4">
        <span className="inline-flex flex-row items-center gap-1.5">
          <RotateCcw className="size-3.5" />
          {t.demo.retry}
        </span>
      </Button>
    </div>
  );
}

export function LiveDemo() {
  const { t } = useI18n();
  const { goDocs } = useRouter();

  const openTopic = (topic: 'quickstart' | 'hosts') => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    goDocs(topic);
  };

  return (
    <section id="demo" className="family-demo" aria-labelledby="demo-title">
      <div>
        <h2 id="demo-title">{t.demo.title}</h2>
        <p>{t.demo.sub}</p>
        <DemoErrorBoundary>
          <Suspense fallback={<DemoLoading />}>
            <DemoPanels />
          </Suspense>
        </DemoErrorBoundary>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border/80 pt-3">
          <a
            href={`${DOCS_PATH}?topic=quickstart`}
            onClick={openTopic('quickstart')}
            className="play-next"
          >
            {t.demo.nextQuickstart} <ArrowRight size={16} aria-hidden />
          </a>
          <a
            href={`${DOCS_PATH}?topic=hosts`}
            onClick={openTopic('hosts')}
            className="play-next"
          >
            {t.demo.nextHosts} <ArrowRight size={16} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
