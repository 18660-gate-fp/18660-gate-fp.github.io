'use client';

import { useMemo, useState } from 'react';
import { cn } from '@/lib/utils';
import { BRAX_CURVES, type BraxCurveEnv } from './data';
import { ABLATIONS_DATA, CORE4_CURVES } from './chartData';
import { MagicCard } from './magic-ui';

type ViewMode = 'brax9' | 'core4' | 'ablations';
type CategoryFilter = 'all' | 'high-dof' | 'locomotion' | 'boundary';

function niceTicks(lo: number, hi: number, count: number): number[] {
  const span = Math.max(hi - lo, 1e-6);
  const raw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const frac = raw / mag;
  const step = (frac < 1.5 ? 1 : frac < 3 ? 2 : frac < 7 ? 5 : 10) * mag;
  const ticks: number[] = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) {
    ticks.push(Number(v.toFixed(6)));
  }
  return ticks;
}

function fmtTick(v: number): string {
  const abs = Math.abs(v);
  const str = abs >= 1000 ? v.toFixed(0) : abs < 10 && v % 1 !== 0 ? v.toFixed(1) : v.toFixed(0);
  return str.replace('-', '−');
}

function fmtVal(v: number): string {
  return v.toFixed(1).replace('-', '−');
}

function SingleCurveCard({ env }: { env: BraxCurveEnv }) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const W = 280;
  const H = 172;
  const padL = 42;
  const padR = 12;
  const padT = 10;
  const padB = 26;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const { lo, hi, xmax, yTicks, xTicks } = useMemo(() => {
    const vals: number[] = [];
    for (let i = 0; i < env.shac.m.length; i++) {
      vals.push(env.shac.m[i] - env.shac.se[i], env.shac.m[i] + env.shac.se[i]);
    }
    for (let i = 0; i < env.fp.m.length; i++) {
      vals.push(env.fp.m[i] - env.fp.se[i], env.fp.m[i] + env.fp.se[i]);
    }
    let minV = Math.min(...vals);
    let maxV = Math.max(...vals);
    const pad = 0.08 * Math.max(maxV - minV, 1);
    minV -= pad;
    maxV += pad;
    const xm = Math.max(env.shac.x[env.shac.x.length - 1], env.fp.x[env.fp.x.length - 1]);
    return {
      lo: minV,
      hi: maxV,
      xmax: xm,
      yTicks: niceTicks(minV, maxV, 3),
      xTicks: niceTicks(0, xm, 3),
    };
  }, [env]);

  const toX = (x: number) => padL + (plotW * x) / (xmax * 1.02);
  const toY = (y: number) => padT + plotH * (1 - (y - lo) / (hi - lo));

  const buildBand = (xArr: number[], mArr: number[], seArr: number[]) => {
    const upper = xArr.map((x, i) => `${toX(x).toFixed(1)},${toY(mArr[i] + seArr[i]).toFixed(1)}`);
    const lower = [...xArr].reverse().map((x, ri) => {
      const i = xArr.length - 1 - ri;
      return `${toX(x).toFixed(1)},${toY(mArr[i] - seArr[i]).toFixed(1)}`;
    });
    return `M ${upper.join(' L ')} L ${lower.join(' L ')} Z`;
  };

  const buildLine = (xArr: number[], mArr: number[]) =>
    `M ${xArr.map((x, i) => `${toX(x).toFixed(1)},${toY(mArr[i]).toFixed(1)}`).join(' L ')}`;

  const activeIdx = hoverIdx ?? env.fp.x.length - 1;
  const activeIter = env.fp.x[activeIdx];
  const shacM = env.shac.m[activeIdx];
  const shacSE = env.shac.se[activeIdx];
  const fpM = env.fp.m[activeIdx];
  const fpSE = env.fp.se[activeIdx];

  return (
    <MagicCard
      className="p-3.5"
      spotlightColor={env.win ? 'rgba(52, 81, 178, 0.07)' : 'rgba(103, 103, 108, 0.06)'}
    >
      <div className="mb-1.5 flex items-start justify-between gap-2">
        <div>
          <div className="text-[14px] font-medium leading-tight text-[#3c3c43]">{env.name}</div>
          <div className="text-[11.5px] text-[#67676c]">
            {env.dof} · {env.seeds} seeds · trig {env.trigRate}
          </div>
        </div>
        <span
          className={cn(
            'shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium tabular-nums',
            env.win
              ? 'bg-[#e9eaff] text-[#3451b2] ring-1 ring-[#c9cdf5]'
              : 'bg-[#f6f6f7] text-[#67676c] ring-1 ring-[#e2e2e3]'
          )}
        >
          {env.deltaLabel}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full select-none overflow-visible"
        style={{ fontFamily: 'var(--font-sans)' }}
        onMouseLeave={() => setHoverIdx(null)}
      >
        {yTicks.map((v) => {
          const y = toY(v);
          return (
            <g key={`y-${v}`}>
              <line x1={padL} x2={padL + plotW} y1={y} y2={y} stroke="#ebebef" strokeWidth={1} />
              <text
                x={padL - 6}
                y={y + 3.5}
                textAnchor="end"
                fontSize="10"
                fill="#67676c"
                className="tabular-nums"
              >
                {fmtTick(v)}
              </text>
            </g>
          );
        })}

        {xTicks.map((v) => {
          const x = toX(v);
          return (
            <g key={`x-${v}`}>
              <line x1={x} x2={x} y1={padT} y2={padT + plotH} stroke="#f3f3f5" strokeWidth={1} />
              <text
                x={x}
                y={padT + plotH + 14}
                textAnchor="middle"
                fontSize="10"
                fill="#67676c"
                className="tabular-nums"
              >
                {fmtTick(v)}
              </text>
            </g>
          );
        })}

        <rect
          x={padL}
          y={padT}
          width={plotW}
          height={plotH}
          fill="none"
          stroke="#c2c2c4"
          strokeWidth={1}
          rx={2}
        />

        {/* SE bands — VitePress red & indigo blue */}
        <path
          d={buildBand(env.shac.x, env.shac.m, env.shac.se)}
          fill="#d5393e"
          fillOpacity={0.14}
        />
        <path d={buildBand(env.fp.x, env.fp.m, env.fp.se)} fill="#3451b2" fillOpacity={0.16} />

        {/* Mean curves */}
        <path
          d={buildLine(env.shac.x, env.shac.m)}
          fill="none"
          stroke="#d5393e"
          strokeWidth={1.9}
          strokeLinejoin="round"
          className="svg-draw"
        />
        <path
          d={buildLine(env.fp.x, env.fp.m)}
          fill="none"
          stroke="#3451b2"
          strokeWidth={2}
          strokeLinejoin="round"
          className="svg-draw"
        />

        {/* Data markers */}
        {env.shac.x.map((x, i) => (
          <circle
            key={`s-${x}`}
            cx={toX(x)}
            cy={toY(env.shac.m[i])}
            r={hoverIdx === i ? 3.5 : 2.1}
            fill="#d5393e"
          />
        ))}
        {env.fp.x.map((x, i) => {
          const cx = toX(x);
          const cy = toY(env.fp.m[i]);
          const r = hoverIdx === i ? 3.3 : 2.1;
          return (
            <rect
              key={`f-${x}`}
              x={cx - r}
              y={cy - r}
              width={r * 2}
              height={r * 2}
              fill="#3451b2"
            />
          );
        })}

        {hoverIdx !== null && (
          <line
            x1={toX(env.fp.x[hoverIdx])}
            x2={toX(env.fp.x[hoverIdx])}
            y1={padT}
            y2={padT + plotH}
            stroke="#929295"
            strokeWidth={1}
            strokeDasharray="3 3"
          />
        )}

        {env.fp.x.map((x, i) => {
          const cx = toX(x);
          const prevX = i === 0 ? padL : (toX(env.fp.x[i - 1]) + cx) / 2;
          const nextX = i === env.fp.x.length - 1 ? padL + plotW : (cx + toX(env.fp.x[i + 1])) / 2;
          return (
            <rect
              key={`hit-${x}`}
              x={prevX}
              y={padT}
              width={Math.max(nextX - prevX, 2)}
              height={plotH}
              fill="transparent"
              onMouseEnter={() => setHoverIdx(i)}
            />
          );
        })}
      </svg>

      <div className="mt-1 flex items-center justify-between border-t border-[#f0f0f2] pt-1.5 text-[11px] tabular-nums text-[#67676c]">
        <span className="text-[#929295]">it {activeIter}</span>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d5393e]" />
            {fmtVal(shacM)} ± {fmtVal(shacSE)}
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-[#3451b2]">
            <span className="h-1.5 w-1.5 rounded-[1px] bg-[#3451b2]" />
            {fmtVal(fpM)} ± {fmtVal(fpSE)}
          </span>
        </div>
      </div>
    </MagicCard>
  );
}

function Core4InteractiveGrid() {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#67676c]">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#3451b2]">
            <span className="h-0.5 w-3.5 bg-[#3451b2]" />
            Gate-FP
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-3.5 bg-[#d5393e]" />
            SHAC <span className="math"><i>N</i></span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-3.5 border-b border-dashed border-[#f19a9d]" />
            SHAC <span className="math">2<i>N</i></span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-3.5 border-b border-dashed border-[#27272a]" />
            BPTT (tuned)
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {CORE4_CURVES.map((bench) => (
          <Core4SingleCard key={bench.id} bench={bench} />
        ))}
      </div>
    </div>
  );
}

function Core4SingleCard({ bench }: { bench: (typeof CORE4_CURVES)[number] }) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const W = 240;
  const H = 158;
  const padL = 38;
  const padR = 8;
  const padT = 8;
  const padB = 22;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const seriesList = useMemo(
    () =>
      [
        { key: 'fp', label: 'FP', color: '#3451b2', dashed: false, data: bench.fp },
        { key: 'shacN', label: 'N', color: '#d5393e', dashed: false, data: bench.shacN },
        { key: 'shac2N', label: '2N', color: '#f19a9d', dashed: true, data: bench.shac2N },
        { key: 'bptt', label: 'BPTT', color: '#27272a', dashed: true, data: bench.bptt },
      ].filter((s): s is { key: string; label: string; color: string; dashed: boolean; data: NonNullable<typeof bench.fp> } => s.data !== null),
    [bench]
  );

  const { lo, hi, xmax, yTicks, xTicks } = useMemo(() => {
    const vals: number[] = [];
    for (const s of seriesList) {
      for (let i = 0; i < s.data.m.length; i++) {
        vals.push(s.data.m[i] - s.data.se[i], s.data.m[i] + s.data.se[i]);
      }
    }
    let minV = Math.min(...vals);
    let maxV = Math.max(...vals);
    const pad = 0.08 * Math.max(maxV - minV, 1);
    minV -= pad;
    maxV += pad;
    const xm = Math.max(...seriesList.map((s) => s.data.x[s.data.x.length - 1]));
    return {
      lo: minV,
      hi: maxV,
      xmax: xm,
      yTicks: niceTicks(minV, maxV, 3),
      xTicks: niceTicks(0, xm, 3),
    };
  }, [seriesList]);

  const toX = (x: number) => padL + (plotW * x) / Math.max(xmax * 1.02, 1);
  const toY = (y: number) => padT + plotH * (1 - (y - lo) / Math.max(hi - lo, 1e-6));

  const fpX = bench.fp.x;
  const activeIdx = hoverIdx ?? fpX.length - 1;
  const activeIter = fpX[activeIdx];

  return (
    <MagicCard className="p-2.5" spotlightColor="rgba(52, 81, 178, 0.06)">
      <div className="mb-1 flex items-center justify-between gap-1.5">
        <div className="truncate text-[12.5px] font-medium leading-tight text-[#3c3c43]">
          {bench.title.replace(/ \(H = \d+\)/, '')}
        </div>
        <span className="shrink-0 rounded-full bg-[#e9eaff] px-1.5 py-0.5 text-[10px] font-medium text-[#3451b2] ring-1 ring-[#c9cdf5] tabular-nums">
          {bench.badge}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full select-none overflow-visible"
        onMouseLeave={() => setHoverIdx(null)}
      >
        {yTicks.map((v) => {
          const y = toY(v);
          return (
            <g key={`y-${v}`}>
              <line x1={padL} x2={padL + plotW} y1={y} y2={y} stroke="#ebebef" strokeWidth={1} />
              <text
                x={padL - 6}
                y={y + 3.5}
                textAnchor="end"
                fontSize="10"
                fill="#67676c"
                className="tabular-nums"
              >
                {fmtTick(v)}
              </text>
            </g>
          );
        })}

        {xTicks.map((v) => {
          const x = toX(v);
          return (
            <g key={`x-${v}`}>
              <line x1={x} x2={x} y1={padT} y2={padT + plotH} stroke="#f3f3f5" strokeWidth={1} />
              <text
                x={x}
                y={padT + plotH + 14}
                textAnchor="middle"
                fontSize="10"
                fill="#67676c"
                className="tabular-nums"
              >
                {fmtTick(v)}
              </text>
            </g>
          );
        })}

        <rect
          x={padL}
          y={padT}
          width={plotW}
          height={plotH}
          fill="none"
          stroke="#c2c2c4"
          strokeWidth={1}
          rx={2}
        />

        {seriesList.map((s) => {
          const upper = s.data.x.map(
            (x, i) => `${toX(x).toFixed(1)},${toY(s.data.m[i] + s.data.se[i]).toFixed(1)}`
          );
          const lower = [...s.data.x].reverse().map((x, ri) => {
            const i = s.data.x.length - 1 - ri;
            return `${toX(x).toFixed(1)},${toY(s.data.m[i] - s.data.se[i]).toFixed(1)}`;
          });
          const line = `M ${s.data.x.map((x, i) => `${toX(x).toFixed(1)},${toY(s.data.m[i]).toFixed(1)}`).join(' L ')}`;
          return (
            <g key={s.key}>
              <path
                d={`M ${upper.join(' L ')} L ${lower.join(' L ')} Z`}
                fill={s.color}
                fillOpacity={s.key === 'fp' ? 0.16 : 0.1}
              />
              <path
                d={line}
                fill="none"
                stroke={s.color}
                strokeWidth={s.key === 'fp' ? 2.1 : 1.5}
                strokeDasharray={s.dashed ? '4 3' : undefined}
                strokeLinejoin="round"
                className="svg-draw"
              />
            </g>
          );
        })}

        {hoverIdx !== null && (
          <line
            x1={toX(activeIter)}
            x2={toX(activeIter)}
            y1={padT}
            y2={padT + plotH}
            stroke="#929295"
            strokeDasharray="3 3"
            strokeWidth={1}
          />
        )}

        {fpX.map((x, i) => {
          const cx = toX(x);
          const prevX = i === 0 ? padL : (toX(fpX[i - 1]) + cx) / 2;
          const nextX = i === fpX.length - 1 ? padL + plotW : (cx + toX(fpX[i + 1])) / 2;
          return (
            <rect
              key={`hit-${x}`}
              x={prevX}
              y={padT}
              width={Math.max(nextX - prevX, 2)}
              height={plotH}
              fill="transparent"
              onMouseEnter={() => setHoverIdx(i)}
            />
          );
        })}
      </svg>

      <div className="mt-1 flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 border-t border-[#f0f0f2] pt-1 text-[10px] tabular-nums text-[#67676c]">
        <span className="text-[#929295]">it {activeIter}</span>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          {seriesList.map((s) => {
            const idx = Math.min(activeIdx, s.data.m.length - 1);
            return (
              <span
                key={s.key}
                className={cn(
                  'inline-flex items-center gap-1',
                  s.key === 'fp' && 'font-medium text-[#3451b2]'
                )}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: s.color }} />
                {s.label} {fmtVal(s.data.m[idx])}
              </span>
            );
          })}
        </div>
      </div>
    </MagicCard>
  );
}

function AblationsInteractiveGrid() {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
        {/* (a) Subspace alignment */}
        <MagicCard className="p-3.5">
          <div className="mb-2 text-[13px] font-medium text-[#3c3c43]">
            (a) Subspace alignment (T2)
          </div>
          <div className="space-y-2">
            {ABLATIONS_DATA.subspace.map((b) => (
              <div
                key={b.label}
                className="group flex items-center gap-2 text-[11.5px]"
              >
                <span
                  className={cn(
                    'w-11 shrink-0 text-right tabular-nums',
                    b.ours ? 'font-medium text-[#3451b2]' : 'text-[#67676c]'
                  )}
                >
                  {b.label}
                </span>
                <div className="h-4 flex-1 overflow-hidden rounded-sm bg-[#f6f6f7]">
                  <div
                    className="h-full rounded-sm transition-all duration-500 group-hover:opacity-85"
                    style={{ width: `${Math.max(b.value * 100, 2)}%`, backgroundColor: b.color }}
                  />
                </div>
                <span
                  className={cn(
                    'w-9 shrink-0 text-right tabular-nums',
                    b.ours ? 'font-semibold text-[#3451b2]' : 'text-[#67676c]'
                  )}
                >
                  {b.value.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </MagicCard>

        {/* (b) CartPole Ablations */}
        <MagicCard className="p-3.5">
          <div className="mb-2 text-[13px] font-medium text-[#3c3c43]">
            (b) Ablations (T3, <span className="math">Δ<i>J</i></span> vs. BPTT)
          </div>
          <div className="space-y-2">
            {ABLATIONS_DATA.cartpole.map((b) => {
              const pct = Math.min(Math.abs(b.value) / 52, 1) * 100;
              return (
                <div
                  key={b.label}
                  className="group flex items-center gap-2 text-[11.5px]"
                >
                  <span
                    className={cn(
                      'w-14 shrink-0 text-right',
                      b.ours ? 'font-medium text-[#3451b2]' : 'text-[#67676c]'
                    )}
                  >
                    {b.label}
                  </span>
                  <div className="h-4 flex-1 overflow-hidden rounded-sm bg-[#f6f6f7]">
                    <div
                      className="h-full rounded-sm transition-all duration-500 group-hover:opacity-85"
                      style={{ width: `${Math.max(pct, 3)}%`, backgroundColor: b.color }}
                    />
                  </div>
                  <span
                    className={cn(
                      'w-11 shrink-0 text-right tabular-nums',
                      b.ours ? 'font-semibold text-[#3451b2]' : 'text-[#67676c]'
                    )}
                  >
                    {b.value >= 0 ? '+' : '−'}
                    {Math.abs(b.value).toFixed(1)}
                  </span>
                </div>
              );
            })}
          </div>
        </MagicCard>

        {/* (c) Adam beta_2 */}
        <MagicCard className="p-3.5">
          <div className="mb-2 text-[13px] font-medium text-[#3c3c43]">
            (c) Adam <span className="math"><i>β</i><sub>2</sub></span> (T2, <span className="math">Δ<i>J</i></span> vs. 2N)
          </div>
          <div className="space-y-2">
            {ABLATIONS_DATA.adam.map((b) => {
              const pct = Math.min(Math.abs(b.value) / 11, 1) * 100;
              return (
                <div
                  key={b.label}
                  className="group flex items-center gap-2 text-[11.5px]"
                >
                  <span
                    className={cn(
                      'w-16 shrink-0 text-right',
                      b.ours ? 'font-medium text-[#3451b2]' : 'text-[#67676c]'
                    )}
                  >
                    {b.label}
                  </span>
                  <div className="h-4 flex-1 overflow-hidden rounded-sm bg-[#f6f6f7]">
                    <div
                      className="h-full rounded-sm transition-all duration-500 group-hover:opacity-85"
                      style={{ width: `${Math.max(pct, 4)}%`, backgroundColor: b.color }}
                    />
                  </div>
                  <span
                    className={cn(
                      'w-11 shrink-0 text-right tabular-nums',
                      b.ours ? 'font-semibold text-[#3451b2]' : 'text-[#67676c]'
                    )}
                  >
                    {Math.abs(b.value) < 0.05
                      ? 'ref.'
                      : `${b.value >= 0 ? '+' : '−'}${Math.abs(b.value).toFixed(1)}`}
                  </span>
                </div>
              );
            })}
          </div>
        </MagicCard>
      </div>
    </div>
  );
}

export function BraxCurvesGrid() {
  const [viewMode, setViewMode] = useState<ViewMode>('brax9');
  const [category, setCategory] = useState<CategoryFilter>('all');

  const filtered = useMemo(() => {
    if (category === 'all') return BRAX_CURVES;
    return BRAX_CURVES.filter((e) => e.category === category);
  }, [category]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-[#e2e2e3] bg-[#f6f6f7] p-1">
          {[
            { id: 'brax9', label: '9-Robot Brax Curves (Interactive)' },
            { id: 'core4', label: '4 Core Benchmarks' },
            { id: 'ablations', label: 'Subspace & Adam Ablations' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setViewMode(tab.id as ViewMode)}
              className={cn(
                'cursor-pointer rounded-lg px-3 py-1.5 text-[13px] font-medium transition-all',
                viewMode === tab.id
                  ? 'bg-white text-[#3451b2] shadow-xs'
                  : 'text-[#67676c] hover:text-[#3c3c43]'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {viewMode === 'brax9' && (
          <div className="flex items-center gap-4 text-[12.5px] text-[#67676c]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#d5393e]" />
              SHAC (baseline)
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[#3451b2]">
              <span className="h-2 w-2 rounded-[2px] bg-[#3451b2]" />
              Gate-FP (ours)
            </span>
          </div>
        )}
      </div>

      {viewMode === 'brax9' && (
        <>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'All 9' },
              { id: 'high-dof', label: 'High-DoF & Manipulation' },
              { id: 'locomotion', label: 'Locomotion' },
              { id: 'boundary', label: 'Regime Boundaries' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setCategory(f.id as CategoryFilter)}
                className={cn(
                  'cursor-pointer rounded-full border px-3 py-1 text-[12px] font-medium transition-colors',
                  category === f.id
                    ? 'border-[#3451b2] bg-[#3451b2] text-white'
                    : 'border-[#e2e2e3] bg-white text-[#67676c] hover:border-[#c9cdf5] hover:text-[#3451b2]'
                )}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((env) => (
              <SingleCurveCard key={env.env} env={env} />
            ))}
          </div>
        </>
      )}

      {viewMode === 'core4' && (
        <div className="space-y-3">
          <Core4InteractiveGrid />
          <p className="text-[13.5px] leading-relaxed text-[#67676c]">
            Held-out return learning curves (mean ± SE across paired seeds) comparing{' '}
            <strong className="font-semibold text-[#3451b2]">Gate-FP</strong> against tuned
            full-horizon BPTT, SHAC (<span className="math"><i>N</i></span>), and equal-cost SHAC (
            <span className="math">2<i>N</i></span>). Gate-FP achieves 0 divergences across every
            benchmark.
          </p>
        </div>
      )}

      {viewMode === 'ablations' && (
        <div className="space-y-3">
          <AblationsInteractiveGrid />
          <p className="text-[13.5px] leading-relaxed text-[#67676c]">
            <strong className="font-semibold text-[#3c3c43]">(a)</strong> Fixed-policy subspace
            alignment on late T2 (<span className="math"><i>H</i> = 8, <i>p</i> = 386</span>):
            temporal splitting lifts cosine from 0.19 (SHAC) to 0.93 (<span className="math"><i>U</i><sub>4</sub></span>) vs. 0.08 (Rand-4).{' '}
            <strong className="font-semibold text-[#3c3c43]">(b)</strong> T3 CartPole ablations (8
            seeds): monotonic gains for <span className="math"><i>K</i> = 2 → 3 → 4</span>; no gate
            (−6.6) and rand 3-D (−31.7) at <span className="math"><i>H</i> = 32</span> vs.
            Gate-FP3 (+1.8) — the no-gate gap is directional, not significant.{' '}
            <strong className="font-semibold text-[#3c3c43]">(c)</strong> Lowering Adam{' '}
            <span className="math"><i>β</i><sub>2</sub></span> from 0.999 to 0.9 cuts late
            second-moment RMS by 132×, which motivates norm preservation inside Gate-FP.
          </p>
        </div>
      )}
    </div>
  );
}
