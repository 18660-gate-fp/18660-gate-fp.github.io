'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { FLOW_FILMSTRIPS } from './data';
import { GifPlayer } from './GifPlayer';

export function MethodFlowShowcase() {
  const [selectedEnv, setSelectedEnv] = useState(FLOW_FILMSTRIPS[0].env);
  const current = FLOW_FILMSTRIPS.find((f) => f.env === selectedEnv) ?? FLOW_FILMSTRIPS[0];

  return (
    <figure className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {FLOW_FILMSTRIPS.map((item) => (
            <button
              key={item.env}
              type="button"
              onClick={() => setSelectedEnv(item.env)}
              className={cn(
                'cursor-pointer rounded-full border px-3 py-1 text-[12.5px] font-medium transition-colors',
                item.env === selectedEnv
                  ? 'border-[#3451b2] bg-[#3451b2] text-white'
                  : 'border-[#e2e2e3] bg-white text-[#67676c] hover:border-[#c9cdf5] hover:text-[#3451b2]'
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="text-[12.5px] text-[#67676c] tabular-nums">
          {current.dof} · {current.trig}
        </span>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#e2e2e3] bg-white">
        <GifPlayer
          key={current.gif}
          src={current.gif}
          alt={`Gate-FP training filmstrip on Brax ${current.label}`}
          durationMs={12400}
        />
      </div>

      <figcaption className="text-[13px] leading-relaxed text-[#67676c]">{current.note}</figcaption>
    </figure>
  );
}
