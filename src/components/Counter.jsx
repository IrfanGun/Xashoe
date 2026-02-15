import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white shadow-card backdrop-blur">
      <span className="font-semibold">Live counter:</span>
      <div className="flex items-center gap-2">
        <button
          onClick={() => setCount((c) => Math.max(0, c - 1))}
          className="h-8 w-8 rounded-full border border-white/10 bg-white/10 font-semibold transition hover:bg-white/20"
          aria-label="decrease"
        >
          -
        </button>
        <span className="min-w-[2ch] text-center tabular-nums">{count}</span>
        <button
          onClick={() => setCount((c) => c + 1)}
          className="h-8 w-8 rounded-full border border-brand-500/40 bg-brand-500/20 font-semibold text-brand-100 transition hover:bg-brand-500/30"
          aria-label="increase"
        >
          +
        </button>
      </div>
    </div>
  );
}
