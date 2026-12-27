import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';

import { Button, cn } from '@unikit-bridge/ui';

import { highlightCode } from '../highlight';
import { useI18n } from '../i18n';

type CodeBlockProps = {
  code: string;
  title?: string;
  lang?: string;
  className?: string;
};

export function CopyCode({ code, label }: { code: string; label?: string }) {
  const { t } = useI18n();
  const [status, setStatus] = useState('');
  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(''), 2500);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Clipboard API denied (e.g. non-secure context) — selection fallback.
      const ta = document.createElement('textarea');
      ta.value = code;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        if (!document.execCommand('copy')) return setStatus(t.common.copyFailed);
      } catch {
        return setStatus(t.common.copyFailed);
      } finally {
        document.body.removeChild(ta);
      }
    }
    setStatus(t.common.copied);
  }

  return (
    <Button variant="ghost" size="sm" onPress={copy} aria-label={label ?? t.common.copy} className="min-h-11 shrink-0 px-2">
      <span role="status" className="inline-flex items-center gap-1.5 text-xs">
        {status === t.common.copied ? <Check size={15} /> : <Copy size={15} />}
        {status || label}
      </span>
    </Button>
  );
}

export function CodeBlock({ code, title, lang = 'bash', className }: CodeBlockProps) {
  return (
    <div className={cn('overflow-hidden rounded-lg border border-border bg-muted/40', className)}>
      <div className="flex min-h-11 items-center justify-between border-b border-border px-3">
        <span className="font-mono text-xs text-muted-foreground">{title ?? 'sh'}</span>
        <CopyCode key={code} code={code} />
      </div>
      <pre className="p-4 font-mono text-[13px] leading-relaxed whitespace-pre-wrap text-foreground [overflow-wrap:anywhere]">
        <code dangerouslySetInnerHTML={{ __html: highlightCode(code, lang) }} />
      </pre>
    </div>
  );
}
