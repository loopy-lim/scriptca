import { formatDuration, type PairStats } from '../demo/bench';
import { useI18n } from '../i18n';

type Timings = Pick<PairStats, 'wasm' | 'js'> & Partial<Pick<PairStats, 'wasmCalls' | 'jsCalls'>>;

export function TimingBars({ timings, onStage = false }: { timings: Timings; onStage?: boolean }) {
  const { t, lang } = useI18n();
  const scale = Math.max(timings.wasm, timings.js, 0.001);
  const lanes = [
    { id: 'wasm', label: t.demo.wasmTime, time: timings.wasm, calls: timings.wasmCalls, bar: onStage ? 'bg-stage-accent' : 'bg-compute' },
    { id: 'js', label: t.demo.jsTime, time: timings.js, calls: timings.jsCalls, bar: onStage ? 'bg-stage-muted' : 'bg-muted-foreground' },
  ];

  return (
    <ul className="grid gap-4" role="list">
      {lanes.map(({ id, label, time, calls, bar }) => (
        <li key={id}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <span className="flex items-center gap-2 text-sm font-medium">
              <span aria-hidden="true" className={`size-2 rounded-full ${bar}`} />
              {label}
            </span>
            <span className="flex flex-wrap items-baseline gap-2 font-mono tabular-nums">
              {calls == null ? null : (
                <span className="text-[11px] text-muted-foreground">{calls.toLocaleString(lang)} {t.demo.callsUnit}</span>
              )}
              <span className="whitespace-nowrap text-sm font-medium">{formatDuration(time)}</span>
            </span>
          </div>
          <div aria-hidden="true" className={`mt-2 h-2 overflow-hidden rounded-sm ${onStage ? 'bg-stage-track' : 'bg-muted'}`}>
            <div className={`h-full rounded-full ${bar}`} style={{ width: `${time / scale * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
