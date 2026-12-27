import { useEffect, useRef, useState } from 'react';
import { CircleCheck, Download, ExternalLink } from 'lucide-react';
import { cn } from '@unikit-bridge/ui';

import { mandelbrotRgba } from '../../core';
import { useI18n } from '../../i18n';
import { GITHUB_URL } from '../../site';
import spec from '../image-presets.json';
import { useImagePreset } from '../image-preset';

type ImageStatus = 'loading' | 'match' | 'mismatch' | 'unavailable' | 'renderError';
const actionClass = 'inline-flex min-h-9 items-center gap-1.5 rounded-md border border-border bg-background px-3 text-xs font-medium web:hover:bg-accent';

export function ImagePanel() {
  const { t } = useI18n();
  const copy = t.demo.tabs.image;
  const { index, setIndex, preset } = useImagePreset();
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label={copy.presetLabel}>
        {spec.presets.map(({ id }, next) => (
          <button
            type="button"
            key={id}
            className={cn(actionClass, index === next && 'border-foreground bg-foreground text-background web:hover:opacity-90 web:hover:bg-foreground')}
            aria-pressed={next === index}
            onClick={() => setIndex(next)}
          >
            {copy.presets[id as keyof typeof copy.presets]}
          </button>
        ))}
      </div>
      <ImageResult key={preset.id} preset={preset} />
    </div>
  );
}

function ImageResult({ preset }: { preset: (typeof spec.presets)[number] }) {
  const { t } = useI18n();
  const copy = t.demo.tabs.image;
  const canvas = useRef<HTMLCanvasElement>(null);
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<ImageStatus>('loading');
  const referenceRoot = `${import.meta.env.BASE_URL}image-demo/`;
  const ready = status !== 'loading' && status !== 'renderError';

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const frame = requestAnimationFrame(async () => {
      const { width, height, iterations } = spec;
      const rgba = new Uint8ClampedArray(width * height * 4);
      try {
        const context = canvas.current?.getContext('2d');
        if (!context) throw new Error('Canvas 2D unavailable');
        const output = mandelbrotRgba(width, height, preset.centerX, preset.centerY, preset.scale, iterations);
        if (output.length !== rgba.length) throw new Error('Invalid RGBA output length');
        rgba.set(output);
        context.putImageData(new ImageData(rgba, width, height), 0, 0);
      } catch {
        setStatus('renderError');
        return;
      }

      try {
        const [response, digest] = await Promise.all([
          fetch(`${referenceRoot}reference.json`, { signal }),
          crypto.subtle.digest('SHA-256', rgba.buffer),
        ]);
        if (!response.ok) throw new Error(`Image reference returned ${response.status}`);
        const reference = (await response.json())?.[preset.id];
        if (typeof reference !== 'string' || !/^[a-f0-9]{64}$/.test(reference)) throw new Error('Invalid image reference');
        const hash = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
        if (!signal.aborted) setStatus(hash === reference ? 'match' : 'mismatch');
      } catch {
        if (!signal.aborted) setStatus('unavailable');
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      controller.abort();
    };
  }, [attempt, preset, referenceRoot]);

  function downloadPreview() {
    const image = canvas.current;
    if (!image) return;
    const link = document.createElement('a');
    link.href = image.toDataURL('image/png');
    link.download = `scriptca-browser-${preset.id}.png`;
    link.click();
  }

  return (
    <div>
      <figure className="mt-3 overflow-hidden rounded-lg border border-border bg-muted/30">
        <canvas
          ref={canvas}
          role="img"
          aria-label={copy.canvasLabel}
          width={spec.width}
          height={spec.height}
          className="block aspect-video w-full"
        />
        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-3 py-2.5 text-xs">
          <span>{copy.browserLabel} · {spec.width}×{spec.height}</span>
          <span role="status" className={cn('inline-flex items-center gap-1.5 text-muted-foreground', status === 'match' && 'font-medium text-foreground')}>
            {status === 'match' && <CircleCheck size={15} aria-hidden className="text-emerald-700 dark:text-emerald-400" />}
            {copy.status[status]}
          </span>
        </figcaption>
      </figure>
      <div className="mt-3 flex flex-wrap gap-2">
        {ready ? (
          <button type="button" onClick={downloadPreview} className={actionClass}>
            <Download aria-hidden="true" className="size-3.5" />{copy.browserPng}
          </button>
        ) : null}
        {status === 'match' || status === 'mismatch' ? (
          <a href={`${referenceRoot}${preset.id}.png`} download className={actionClass}>
            <Download aria-hidden="true" className="size-3.5" />{copy.nativePng}
          </a>
        ) : null}
        {status === 'unavailable' || status === 'renderError' ? (
          <button type="button" className={actionClass} onClick={() => { setStatus('loading'); setAttempt((n) => n + 1); }}>
            {t.demo.retry}
          </button>
        ) : null}
        <a href={`${GITHUB_URL}/tree/main/site#image-demo`} className={actionClass}>
          <ExternalLink aria-hidden="true" className="size-3.5" />{copy.sourceLink}
        </a>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{copy.note}</p>
    </div>
  );
}
