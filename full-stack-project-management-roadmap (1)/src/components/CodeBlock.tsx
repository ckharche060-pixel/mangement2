import { useState } from "react";

export function CodeBlock({ code, language = "ts", filename }: { code: string; language?: string; filename?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore */
    }
  };
  return (
    <div className="overflow-hidden rounded-xl border border-slate-700/50 bg-slate-900/80 shadow-lg">
      <div className="flex items-center justify-between border-b border-slate-700/50 bg-slate-900/80 px-4 py-2">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
          </div>
          {filename && (
            <span className="ml-3 font-mono text-xs text-slate-400">{filename}</span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">{language}</span>
          <button
            onClick={copy}
            className="rounded-md border border-slate-700 bg-slate-800 px-2 py-1 text-[11px] font-medium text-slate-300 transition hover:bg-slate-700"
          >
            {copied ? "✓ Copied" : "Copy"}
          </button>
        </div>
      </div>
      <pre className="max-h-[480px] overflow-auto p-4 text-[12.5px] leading-relaxed text-slate-200">
        <code className="font-mono whitespace-pre">{code}</code>
      </pre>
    </div>
  );
}
