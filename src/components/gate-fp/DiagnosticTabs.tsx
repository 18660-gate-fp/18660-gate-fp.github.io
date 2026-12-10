'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { DIAGNOSTIC_FIGURES } from './data';
import { EPS_DATA, OMEGA_DATA, RATIO_DATA } from './chartData';
import { MethodDiagram } from './MethodDiagram';

function fmtNum(v: number, digits = 2) {
  return v.toFixed(digits).replace('-', '−');
}

function RatioInteractiveChart() {
  const [hovered, setHovered] = useState<{
    panel: string;
    label: string;
    rho: number;
    harm: number;
  } | null>(null);

  const W = 340;
  const H = 205;
  const padL = 38;
  const padR = 14;
  const padT = 22;
  const padB = 30;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const logMin = Math.log10(0.07);
  const logMax = Math.log10(600);
  const toX = (rho: number) =>
    padL + plotW * ((Math.log10(Math.max(rho, 0.07)) - logMin) / (logMax - logMin));
  const toY = (harm: number) => padT + plotH * (1 - (harm + 0.03) / 1.06);

  const panels = [
    { key: 'nearOptimum' as const, title: 'Near optimum' },
    { key: 'training' as const, title: 'During training' },
  ];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#67676c]">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#a5b4ec]" />
            MC critic
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full border border-[#3451b2] bg-white" />
            TD critic
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-[#d5393e]">
            <span className="h-0.5 w-3.5 bg-[#d5393e]" />
            Binned mean
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {panels.map(({ key, title }) => {
          const d = RATIO_DATA[key];
          const linePath = `M ${d.binned.map(([x, y]) => `${toX(x).toFixed(1)},${toY(y).toFixed(1)}`).join(' L ')}`;
          return (
            <div key={key} className="rounded-xl border border-[#e2e2e3] bg-white p-2.5">
              <svg
                viewBox={`0 0 ${W} ${H}`}
                className="w-full select-none overflow-visible"
                onMouseLeave={() => setHovered(null)}
              >
                <text
                  x={padL + plotW / 2}
                  y={13}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="500"
                  fill="#3c3c43"
                >
                  {title}
                </text>

                {[0, 0.5, 1].map((yv) => (
                  <g key={`y-${yv}`}>
                    <line
                      x1={padL}
                      x2={padL + plotW}
                      y1={toY(yv)}
                      y2={toY(yv)}
                      stroke={yv === 0.5 ? '#c2c2c4' : '#f0f0f2'}
                      strokeDasharray={yv === 0.5 ? '3 3' : undefined}
                      strokeWidth={1}
                    />
                    <text
                      x={padL - 6}
                      y={toY(yv) + 3.5}
                      textAnchor="end"
                      fontSize="10"
                      fill="#67676c"
                      className="tabular-nums"
                    >
                      {yv === 0.5 ? '1/2' : yv}
                    </text>
                  </g>
                ))}

                {[0.1, 1, 10, 100].map((xv) => (
                  <g key={`x-${xv}`}>
                    <line
                      x1={toX(xv)}
                      x2={toX(xv)}
                      y1={padT}
                      y2={padT + plotH}
                      stroke={xv === 1 ? '#929295' : '#f3f3f5'}
                      strokeDasharray={xv === 1 ? '4 3' : undefined}
                      strokeWidth={xv === 1 ? 1.1 : 1}
                    />
                    <text
                      x={toX(xv)}
                      y={padT + plotH + 14}
                      textAnchor="middle"
                      fontSize="10"
                      fill="#67676c"
                      className="tabular-nums"
                    >
                      {xv}
                    </text>
                  </g>
                ))}

                <text
                  x={padL + plotW / 2}
                  y={H - 2}
                  textAnchor="middle"
                  fontSize="10"
                  fill="#67676c"
                  className="math"
                >
                  ρ = ‖δ‖ / ‖g‖
                </text>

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

                {d.mc.map(([rx, hy], idx) => (
                  <circle
                    key={`mc-${idx}`}
                    cx={toX(rx)}
                    cy={toY(hy)}
                    r={hovered?.rho === rx && hovered?.harm === hy ? 4.5 : 2.7}
                    fill="#a5b4ec"
                    fillOpacity={0.82}
                    className="cursor-pointer transition-all"
                    onMouseEnter={() =>
                      setHovered({ panel: title, label: 'MC critic', rho: rx, harm: hy })
                    }
                  />
                ))}

                {d.td.map(([rx, hy], idx) => (
                  <circle
                    key={`td-${idx}`}
                    cx={toX(rx)}
                    cy={toY(hy)}
                    r={hovered?.rho === rx && hovered?.harm === hy ? 4.5 : 2.7}
                    fill="white"
                    fillOpacity={0.85}
                    stroke="#3451b2"
                    strokeWidth={1}
                    className="cursor-pointer transition-all"
                    onMouseEnter={() =>
                      setHovered({ panel: title, label: 'TD critic', rho: rx, harm: hy })
                    }
                  />
                ))}

                <path
                  d={linePath}
                  fill="none"
                  stroke="#d5393e"
                  strokeWidth={2.2}
                  strokeLinejoin="round"
                  className="svg-draw"
                />

                {d.binned.map(([rx, hy], idx) => (
                  <circle
                    key={`bin-${idx}`}
                    cx={toX(rx)}
                    cy={toY(hy)}
                    r={hovered?.rho === rx && hovered?.harm === hy ? 5 : 3.4}
                    fill="#d5393e"
                    className="cursor-pointer transition-all"
                    onMouseEnter={() =>
                      setHovered({ panel: title, label: 'Binned mean', rho: rx, harm: hy })
                    }
                  />
                ))}
              </svg>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function EpsInteractiveChart() {
  const [testbed, setTestbed] = useState<'t1' | 't2'>('t1');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const data = EPS_DATA[testbed];
  const epsList = data.eps;
  const activeIdx = hoverIdx ?? epsList.length - 1;
  const activeEps = epsList[activeIdx];

  const W = 680;
  const H = 225;
  const padL = 46;
  const padR = 24;
  const padT = 18;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const minLog = Math.log10(epsList[0]);
  const maxLog = Math.log10(epsList[epsList.length - 1]);
  const toX = (e: number) =>
    padL + plotW * ((Math.log10(e) - minLog) / Math.max(maxLog - minLog, 1e-6));
  const toY = (v: number) => padT + plotH * (1 - (v + 0.03) / 0.63);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl border border-[#e2e2e3] bg-[#f6f6f7] p-1">
          {[
            { id: 't1' as const, label: 'T1: LQ + MLP (H = 32)' },
            { id: 't2' as const, label: 'T2: Obstacle (H = 32)' },
          ].map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => {
                setTestbed(b.id);
                setHoverIdx(null);
              }}
              className={cn(
                'cursor-pointer rounded-lg px-3 py-1 text-[12.5px] font-medium transition-all',
                testbed === b.id
                  ? 'bg-white text-[#3451b2] shadow-xs'
                  : 'text-[#67676c] hover:text-[#3c3c43]'
              )}
            >
              {b.label}
            </button>
          ))}
        </div>

        <span className="math text-[12px] text-[#3451b2] tabular-nums">
          ε = {activeEps.toExponential(0)} · No repair {fmtNum(data.series[0].values[activeIdx], 3)} vs.
          Leading {fmtNum(data.series[3].values[activeIdx], 3)}
        </span>
      </div>

      <div className="rounded-xl border border-[#e2e2e3] bg-white p-3">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full select-none overflow-visible"
          onMouseLeave={() => setHoverIdx(null)}
        >
          {[0, 0.25, 0.5].map((yv) => (
            <g key={`y-${yv}`}>
              <line
                x1={padL}
                x2={padL + plotW}
                y1={toY(yv)}
                y2={toY(yv)}
                stroke={yv === 0.5 ? '#929295' : '#f0f0f2'}
                strokeDasharray={yv === 0.5 ? '4 3' : undefined}
                strokeWidth={1}
              />
              <text
                x={padL - 8}
                y={toY(yv) + 3.5}
                textAnchor="end"
                fontSize="10.5"
                fill="#67676c"
                className="tabular-nums"
              >
                {yv === 0.5 ? '1/2' : yv}
              </text>
            </g>
          ))}

          {epsList.map((e) => (
            <g key={`x-${e}`}>
              <line x1={toX(e)} x2={toX(e)} y1={padT} y2={padT + plotH} stroke="#f3f3f5" strokeWidth={1} />
              <text
                x={toX(e)}
                y={padT + plotH + 16}
                textAnchor="middle"
                fontSize="10.5"
                fill="#67676c"
                className="math tabular-nums"
              >
                {e.toExponential(0)}
              </text>
            </g>
          ))}

          <text
            x={padL + plotW / 2}
            y={H - 2}
            textAnchor="middle"
            fontSize="11"
            fill="#67676c"
            className="math"
          >
            distance ε to optimum θ*
          </text>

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

          {data.series.map((s) => {
            const path = `M ${epsList.map((e, i) => `${toX(e).toFixed(1)},${toY(s.values[i]).toFixed(1)}`).join(' L ')}`;
            const upper = epsList.map((e, i) => `${toX(e).toFixed(1)},${toY(s.values[i] + s.se[i]).toFixed(1)}`);
            const lower = [...epsList]
              .reverse()
              .map((e, ri) => {
                const i = epsList.length - 1 - ri;
                return `${toX(e).toFixed(1)},${toY(Math.max(0, s.values[i] - s.se[i])).toFixed(1)}`;
              });
            return (
              <g key={s.id}>
                {s.se.some((v) => v > 0) && (
                  <path
                    d={`M ${upper.join(' L ')} L ${lower.join(' L ')} Z`}
                    fill={s.color}
                    fillOpacity={s.id === 'leading' || s.id === 'original' ? 0.14 : 0.08}
                  />
                )}
                <path
                  d={path}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={s.id === 'leading' || s.id === 'original' ? 2.4 : 1.7}
                  strokeDasharray={s.id === 'random' || s.id === 'uniform' ? '4 3' : undefined}
                  strokeLinejoin="round"
                  className="svg-draw"
                />
                {epsList.map((e, i) => (
                  <circle
                    key={`${s.id}-${e}`}
                    cx={toX(e)}
                    cy={toY(s.values[i])}
                    r={activeIdx === i ? 4.2 : 2.8}
                    fill={s.color}
                  />
                ))}
              </g>
            );
          })}

          <line
            x1={toX(activeEps)}
            x2={toX(activeEps)}
            y1={padT}
            y2={padT + plotH}
            stroke="#929295"
            strokeDasharray="3 3"
            strokeWidth={1}
          />

          {epsList.map((e, i) => {
            const cx = toX(e);
            const prevX = i === 0 ? padL : (toX(epsList[i - 1]) + cx) / 2;
            const nextX = i === epsList.length - 1 ? padL + plotW : (cx + toX(epsList[i + 1])) / 2;
            return (
              <rect
                key={`hit-${e}`}
                x={prevX}
                y={padT}
                width={Math.max(nextX - prevX, 10)}
                height={plotH}
                fill="transparent"
                onMouseEnter={() => setHoverIdx(i)}
              />
            );
          })}
        </svg>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#f0f0f2] pt-2 text-[12px] tabular-nums">
          {data.series.map((s) => (
            <span key={s.id} className="inline-flex items-center gap-1.5 text-[#3c3c43]">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
              <span className={s.id === 'leading' ? 'font-medium text-[#3451b2]' : 'text-[#67676c]'}>
                {s.label}:
              </span>
              <span className="font-medium">
                {fmtNum(s.values[activeIdx], 3)}
                {s.se[activeIdx] > 0 ? ` ± ${fmtNum(s.se[activeIdx], 3)}` : ''}
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function OmegaInteractiveChart() {
  const [hoverInfo, setHoverInfo] = useState<string | null>(null);

  const W = 340;
  const H = 205;
  const padL = 38;
  const padR = 14;
  const padT = 22;
  const padB = 30;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const panels = [
    { key: 'synthetic' as const, title: '(a) Synthetic critic error (q_rem = 0.65)' },
    { key: 'learned' as const, title: '(b) Learned critics (MC & TD)' },
  ];

  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {panels.map(({ key, title }) => {
          const seriesList = OMEGA_DATA[key];
          const allX = seriesList.flatMap((s) => s.x);
          const minX = Math.min(...allX);
          const maxX = Math.max(...allX);
          const toX = (x: number) => padL + plotW * ((x - minX) / Math.max(maxX - minX, 1e-6));
          const toY = (y: number) => padT + plotH * (1 - (y + 0.02) / 0.82);

          return (
            <div key={key} className="rounded-xl border border-[#e2e2e3] bg-white p-2.5">
              <svg
                viewBox={`0 0 ${W} ${H}`}
                className="w-full select-none overflow-visible"
                onMouseLeave={() => setHoverInfo(null)}
              >
                <text
                  x={padL + plotW / 2}
                  y={13}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="500"
                  fill="#3c3c43"
                >
                  {title}
                </text>

                {[0, 0.25, 0.5, 0.75].map((yv) => (
                  <g key={`y-${yv}`}>
                    <line
                      x1={padL}
                      x2={padL + plotW}
                      y1={toY(yv)}
                      y2={toY(yv)}
                      stroke={yv === 0.5 ? '#929295' : '#f0f0f2'}
                      strokeDasharray={yv === 0.5 ? '4 3' : undefined}
                      strokeWidth={1}
                    />
                    <text
                      x={padL - 6}
                      y={toY(yv) + 3.5}
                      textAnchor="end"
                      fontSize="10"
                      fill="#67676c"
                      className="tabular-nums"
                    >
                      {yv === 0.5 ? '1/2' : yv}
                    </text>
                  </g>
                ))}

                <text
                  x={padL + plotW / 2}
                  y={H - 2}
                  textAnchor="middle"
                  fontSize="10"
                  fill="#67676c"
                  className="math"
                >
                  oracle overlap ω
                </text>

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
                  const path = `M ${s.x.map((x, i) => `${toX(x).toFixed(1)},${toY(s.y[i]).toFixed(1)}`).join(' L ')}`;
                  const upper = s.x.map((x, i) => `${toX(x).toFixed(1)},${toY(s.y[i] + s.se[i]).toFixed(1)}`);
                  const lower = [...s.x]
                    .reverse()
                    .map((x, ri) => {
                      const i = s.x.length - 1 - ri;
                      return `${toX(x).toFixed(1)},${toY(Math.max(0, s.y[i] - s.se[i])).toFixed(1)}`;
                    });
                  return (
                    <g key={s.label}>
                      <path
                        d={`M ${upper.join(' L ')} L ${lower.join(' L ')} Z`}
                        fill={s.color}
                        fillOpacity={0.14}
                      />
                      <path
                        d={path}
                        fill="none"
                        stroke={s.color}
                        strokeWidth={2}
                        strokeDasharray={s.dashed ? '4 3' : undefined}
                        strokeLinejoin="round"
                        className="svg-draw"
                      />
                      {s.x.map((x, i) => (
                        <circle
                          key={`${s.label}-${i}`}
                          cx={toX(x)}
                          cy={toY(s.y[i])}
                          r={3.2}
                          fill={s.color}
                          className="cursor-pointer"
                          onMouseEnter={() =>
                            setHoverInfo(
                              `${s.label} · ω = ${fmtNum(x, 3)}, harm = ${fmtNum(s.y[i], 3)} ± ${fmtNum(s.se[i], 3)}`
                            )
                          }
                        />
                      ))}
                    </g>
                  );
                })}
              </svg>

              <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 border-t border-[#f0f0f2] pt-1.5 text-[11px] text-[#67676c]">
                {seriesList.map((s) => (
                  <span key={s.label} className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
                    {s.label}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function DiagnosticTabs() {
  const [activeId, setActiveId] = useState(DIAGNOSTIC_FIGURES[0].id);
  const current = DIAGNOSTIC_FIGURES.find((f) => f.id === activeId) ?? DIAGNOSTIC_FIGURES[0];

  return (
    <figure className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {DIAGNOSTIC_FIGURES.map((fig) => (
          <button
            key={fig.id}
            type="button"
            onClick={() => setActiveId(fig.id)}
            className={cn(
              'cursor-pointer rounded-full border px-3 py-1 text-[12.5px] font-medium transition-colors',
              fig.id === activeId
                ? 'border-[#3451b2] bg-[#3451b2] text-white'
                : 'border-[#e2e2e3] bg-white text-[#67676c] hover:border-[#c9cdf5] hover:text-[#3451b2]'
            )}
          >
            {fig.label}
          </button>
        ))}
      </div>

      <div>
        {activeId === 'method' && <MethodDiagram />}
        {activeId === 'ratio' && <RatioInteractiveChart />}
        {activeId === 'eps' && <EpsInteractiveChart />}
        {activeId === 'omega' && <OmegaInteractiveChart />}
      </div>

      <figcaption className="text-[13px] leading-relaxed text-[#67676c]">
        {current.caption}
      </figcaption>
    </figure>
  );
}