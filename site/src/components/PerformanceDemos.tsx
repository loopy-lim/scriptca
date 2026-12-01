import { Tabs, TabsContent, TabsList, TabsTrigger } from '@unikit-bridge/ui';

import { FibPanel } from '../demo/panels/FibPanel';
import { PipelinePanel } from '../demo/panels/PipelinePanel';
import { SignalPanel } from '../demo/panels/SignalPanel';
import { useI18n } from '../i18n';

export default function PerformanceDemos() {
  const { t } = useI18n();

  return (
    <Tabs defaultValue="signal">
      <TabsList className="benchmark-tabs grid! h-auto! w-full grid-cols-3 gap-1.5 p-1.5" aria-label={t.bench.workloadLabel}>
        <TabsTrigger value="signal" className="min-h-11 min-w-0 cursor-pointer whitespace-normal">{t.demo.tabs.signal.label}</TabsTrigger>
        <TabsTrigger value="fib" className="min-h-11 min-w-0 cursor-pointer whitespace-normal">{t.demo.tabs.fib.label}</TabsTrigger>
        <TabsTrigger value="pipeline" className="min-h-11 min-w-0 cursor-pointer whitespace-normal">{t.demo.tabs.pipeline.label}</TabsTrigger>
      </TabsList>
      <TabsContent value="signal" className="mt-4"><SignalPanel /></TabsContent>
      <TabsContent value="fib" className="mt-4"><FibPanel /></TabsContent>
      <TabsContent value="pipeline" className="mt-4"><PipelinePanel /></TabsContent>
    </Tabs>
  );
}
