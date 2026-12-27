import { useState } from 'react';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@unikit-bridge/ui';

import { useI18n } from '../i18n';
import { CalciumPanel } from '../demo/panels/CalciumPanel';
import { ImagePanel } from '../demo/panels/ImagePanel';
import { useImagePreset } from '../demo/image-preset';
import spec from '../demo/image-presets.json';
import { DEMO_TABS, type DemoTabKey } from '../demo/types';
import { highlightCode } from '../highlight';
import { CodeXml } from 'lucide-react';

/**
 * The tabbed demo panels — the React.lazy chunk that pulls in the compiled
 * core. Calcium keeps its own wasm engine + JS twin behind dynamic imports
 * inside the panel so only visitors who open that tab fetch them.
 */

const PANELS: Record<DemoTabKey, () => React.JSX.Element> = {
  image: ImagePanel,
  calcium: CalciumPanel,
};

export default function DemoPanels() {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<DemoTabKey>('image');
  const activeMeta = t.demo.tabs[activeTab];
  const { preset } = useImagePreset();
  const code = activeTab === 'image' ? `const args = [
  ${spec.width}, ${spec.height},
  ${preset.centerX}, ${preset.centerY},
  ${preset.scale},
  ${spec.iterations},
] as const;

${activeMeta.code}` : activeMeta.code;

  return (
    <div className="playground core-demo">
      <div className="min-w-0 p-4 sm:p-6">
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as DemoTabKey)}>
          <TabsList className="max-w-full overflow-x-auto">
            {DEMO_TABS.map((key) => (
              <TabsTrigger key={key} value={key}>
                {t.demo.tabs[key].label}
              </TabsTrigger>
            ))}
          </TabsList>
          {DEMO_TABS.map((key) => {
            const Panel = PANELS[key];
            return (
              <TabsContent key={key} value={key} className="mt-5">
                <Panel />
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
      <div className="play-source font-mono">
        <div className="play-file"><CodeXml size={18} aria-hidden />{activeMeta.source}</div>
        <pre><code dangerouslySetInnerHTML={{ __html: highlightCode(code, 'ts') }} /></pre>
        <div className="core-format">{activeMeta.abi}</div>
      </div>
    </div>
  );
}
