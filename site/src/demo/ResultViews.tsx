import { Play } from 'lucide-react';

import { Button } from '@unikit-bridge/ui';

import { TimingBars } from '../components/TimingBars';
import { useI18n } from '../i18n';
import type { PairStats } from './bench';

/** What a measured panel reports: its own display value + the timing pair. */
export type Result = { value: string } & PairStats;

/** Side-by-side WASM vs JS timing for a single measured call. */
export function ResultView({ result }: { result: Result }) {
  const { t } = useI18n();
  const ratio = Math.max(result.wasm, result.js) / Math.min(result.wasm, result.js);
  const wasmWins = result.wasm < result.js;
  const winner = wasmWins ? t.demo.wasmTime : t.demo.jsTime;

  return (
    <div className="mt-5 rounded-lg border border-border bg-muted/20 p-4">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div className="min-w-0">
          <p className="text-xs font-medium text-muted-foreground">{t.demo.result}</p>
          <p className="mt-0.5 break-all font-mono text-base font-medium tabular-nums">→ {result.value}</p>
        </div>
        <p role="status" className={`rounded-full px-2.5 py-1 text-xs font-medium ${wasmWins && ratio >= 1.05 ? 'bg-compute/10 text-compute' : 'bg-muted text-foreground'}`}>
          {ratio < 1.05 ? t.demo.nearTie : `${winner} ${ratio.toFixed(2)}× ${t.demo.faster}`}
        </p>
      </div>
      <div className="mt-4 border-t border-border pt-4"><TimingBars timings={result} /></div>
      <p className="mt-3 text-xs text-muted-foreground">{result.rounds} {t.demo.avgOf}</p>
    </div>
  );
}

// UniKit's Button wraps children in a single Text span, so an icon next to a
// label needs its own inline-flex row to sit side by side.
export function RunButton({ onRun, busy = false }: { onRun: () => void; busy?: boolean }) {
  const { t } = useI18n();
  return (
    <Button onPress={onRun} disabled={busy} className="mt-4 min-h-11 cursor-pointer bg-compute text-compute-foreground web:hover:bg-compute/90">
      <span className="inline-flex flex-row items-center gap-1.5">
        <Play className="size-3.5" />
        {busy ? t.demo.running : t.demo.run}
      </span>
    </Button>
  );
}
