import { useState } from 'react';
import { Badge, cn } from '@unikit-bridge/ui';

import { highlightCode } from '../highlight';
import { useI18n } from '../i18n';
import { ScrollHint } from './ScrollHint';

export function TargetRouter() {
  const { t } = useI18n();
  const copy = t.hero.router;
  const [selectedId, setSelectedId] = useState('browser');
  const active = copy.targets.find(({ id }) => id === selectedId) ?? copy.targets[0];

  return (
    <div className="min-w-0 rounded-xl border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
        <span className="font-mono text-xs text-muted-foreground">{copy.header}</span>
        <Badge variant="secondary" className="font-mono text-[11px]">{copy.badge}</Badge>
      </div>
      <div className="grid gap-3 p-4">
        <div className="min-w-0 rounded-lg bg-muted/50 p-3">
          <p className="font-mono text-xs text-muted-foreground">{copy.sourceFile} · {copy.sourceLabel}</p>
          <ScrollHint>
            <pre className="mt-1.5 overflow-x-auto font-mono text-xs"><code dangerouslySetInnerHTML={{ __html: highlightCode(copy.sourceCode, 'ts') }} /></pre>
          </ScrollHint>
        </div>
        <div>
          <p className="mb-2 text-xs font-medium text-muted-foreground">{copy.targetLabel}</p>
          <div className="grid grid-cols-2 gap-2" role="group" aria-label={copy.targetLabel}>
            {copy.targets.map((target) => (
              <button key={target.id} type="button" aria-pressed={target.id === active.id} onClick={() => setSelectedId(target.id)}
                className={cn('min-h-11 min-w-0 cursor-pointer rounded-lg border px-2.5 py-1.5 text-left text-xs font-medium web:transition-colors', target.id === active.id ? 'border-[var(--family-blue)] bg-site-band text-[var(--family-blue)]' : 'border-border web:hover:bg-muted/60')}>
                {target.label}<span className="block font-mono text-[10px]">{target.kind}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-border p-3">
          <p className="font-mono text-xs text-muted-foreground">{copy.artifactLabel}</p>
          <p className="mt-1 break-words font-mono text-xs">{active.artifact}</p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{active.wiring}</p>
        </div>
        <div className="min-w-0 rounded-lg bg-muted/50 p-3">
          <p className="font-mono text-xs text-muted-foreground">{copy.callSiteLabel}</p>
          <ScrollHint>
            <pre className="mt-1.5 overflow-x-auto font-mono text-xs leading-relaxed"><code dangerouslySetInnerHTML={{ __html: highlightCode(active.callSiteCode, 'ts') }} /></pre>
          </ScrollHint>
        </div>
      </div>
    </div>
  );
}
