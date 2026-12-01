import { useState } from 'react';

import { integrateSignal } from '../../core';
import { useI18n } from '../../i18n';
import { integrateSignal as integrateSignalJs } from '../../signal';
import { measurePair } from '../bench';
import { ResultView, RunButton, type Result } from '../ResultViews';

const limits = [1, 0.875];
const tolerance = 1e-13;

function batch(integrate: typeof integrateSignal, n: number): number {
  let total = 0;
  for (let i = 0; i < n; i++) total += integrate(0, limits[i & 1], tolerance);
  return total;
}

export function SignalPanel() {
  const { t } = useI18n();
  const [result, setResult] = useState<Result | null>(null);
  const [mismatch, setMismatch] = useState(false);

  function run() {
    const values = limits.map((limit) => integrateSignal(0, limit, tolerance));
    const agrees = limits.every((limit, index) =>
      Math.abs(values[index] - integrateSignalJs(0, limit, tolerance)) <= 1e-12,
    );
    setMismatch(!agrees);
    setResult(agrees ? {
      value: values[0].toPrecision(12),
      ...measurePair((n) => batch(integrateSignal, n), (n) => batch(integrateSignalJs, n), {
        minBatch: 32,
        maxBatch: 1024,
      }),
    } : null);
  }

  return (
    <div>
      <p className="text-sm text-muted-foreground">{t.demo.tabs.signal.desc}</p>
      <RunButton onRun={run} />
      {mismatch ? <p role="alert" className="mt-3 text-sm">{t.demo.tabs.signal.mismatch}</p> : null}
      {result ? <ResultView result={result} /> : null}
    </div>
  );
}
