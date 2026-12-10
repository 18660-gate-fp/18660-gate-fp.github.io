'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { BIBTEX_CITATION, BRAX_TABLE_ROWS, CORE_TABLE_ROWS } from './data';
import { MagicCard } from './magic-ui';

export function BenchmarkTables() {
  const [tab, setTab] = useState<'brax' | 'core'>('brax');

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl border border-[#e2e2e3] bg-[#f6f6f7] p-1">
          <button
            type="button"
            onClick={() => setTab('brax')}
            className={cn(
              'cursor-pointer rounded-lg px-3 py-1 text-[13px] font-medium transition-all',
              tab === 'brax'
                ? 'bg-white text-[#3451b2] shadow-xs'
                : 'text-[#67676c] hover:text-[#3c3c43]'
            )}
          >
            9-Robot Brax Suite
          </button>
          <button
            type="button"
            onClick={() => setTab('core')}
            className={cn(
              'cursor-pointer rounded-lg px-3 py-1 text-[13px] font-medium transition-all',
              tab === 'core'
                ? 'bg-white text-[#3451b2] shadow-xs'
                : 'text-[#67676c] hover:text-[#3c3c43]'
            )}
          >
            4 Core Benchmarks
          </button>
        </div>
      </div>

      <MagicCard className="overflow-hidden">
        <div>
          {tab === 'brax' ? (
            <table className="w-full table-auto border-collapse text-left text-[12px]">
              <thead>
                <tr className="border-b border-[#e2e2e3] bg-[#f6f6f7] text-[11.5px] font-medium text-[#67676c]">
                  <th className="px-2.5 py-2">Environment (DoF, <span className="math"><i>p</i></span>)</th>
                  <th className="px-2 py-2"><span className="math"><i>N</i>/It/<i>S</i></span></th>
                  <th className="px-2 py-2">SHAC</th>
                  <th className="px-2 py-2">Gate-FP3 (ours)</th>
                  <th className="px-2 py-2">Trig.</th>
                  <th className="px-2 py-2"><span className="math">Δ<i>J</i></span></th>
                  <th className="px-2.5 py-2">Regime / Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f0f0f2] tabular-nums">
                {BRAX_TABLE_ROWS.map((row) => (
                  <tr
                    key={row.env}
                    className={cn(
                      'transition-colors hover:bg-[#f6f6f7]/70',
                      row.dividerBefore && 'border-t-2 border-[#e2e2e3]'
                    )}
                  >
                    <td className="px-2.5 py-2">
                      <div className="font-medium text-[#3c3c43]">{row.env}</div>
                      <div className="text-[11px] text-[#929295]">{row.spec}</div>
                    </td>
                    <td className="px-2 py-2 text-[11.5px] text-[#67676c]">{row.budget}</td>
                    <td className="px-2 py-2 text-[#67676c]">{row.shac}</td>
                    <td
                      className={cn(
                        'px-2 py-2',
                        row.win ? 'font-semibold text-[#3451b2]' : 'text-[#67676c]'
                      )}
                    >
                      {row.gateFp}
                    </td>
                    <td className="px-2 py-2 text-[#67676c]">{row.trig}</td>
                    <td className="px-2 py-2">
                      <span
                        className={cn(
                          'inline-block rounded-md px-1.5 py-0.5 text-[11.5px] font-medium',
                          row.win ? 'bg-[#e9eaff] text-[#3451b2]' : 'bg-[#f6f6f7] text-[#67676c]'
                        )}
                      >
                        {row.delta}
                      </span>
                    </td>
                    <td className="px-2.5 py-2 text-[11.5px] leading-snug text-[#67676c]">
                      {row.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full table-auto border-collapse text-left text-[12px]">
              <thead>
                <tr className="border-b border-[#e2e2e3] bg-[#f6f6f7] text-[11.5px] font-medium text-[#67676c]">
                  <th className="px-2.5 py-2">Benchmark</th>
                  <th className="px-2 py-2">Method</th>
                  <th className="px-2 py-2"><span className="math"><i>H</i></span></th>
                  <th className="px-2 py-2">Div.</th>
                  <th className="px-2 py-2">Return <span className="math"><i>J</i></span></th>
                  <th className="px-2 py-2">Trig.</th>
                  <th className="px-2.5 py-2">Notes / 95% CI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f0f0f2] tabular-nums">
                {CORE_TABLE_ROWS.map((row, idx) => (
                  <tr
                    key={`${row.benchmark}-${row.method}-${idx}`}
                    className={cn(
                      'transition-colors hover:bg-[#f6f6f7]/70',
                      row.dividerBefore && 'border-t-2 border-[#e2e2e3]',
                      row.highlight && 'bg-[#e9eaff]/45'
                    )}
                  >
                    <td className="px-2.5 py-2 font-medium text-[#3c3c43]">{row.benchmark}</td>
                    <td
                      className={cn(
                        'px-2 py-2',
                        row.highlight ? 'font-semibold text-[#3451b2]' : 'text-[#3c3c43]'
                      )}
                    >
                      {row.method}
                    </td>
                    <td className="px-2 py-2 text-[11.5px] text-[#67676c]">{row.horizon}</td>
                    <td className="px-2 py-2">
                      <span
                        className={cn(
                          'inline-block rounded-md px-1.5 py-0.5 text-[11.5px] font-medium',
                          row.danger
                            ? 'bg-[#fee4e8] text-[#d5393e]'
                            : row.highlight
                              ? 'bg-[#e9eaff] text-[#3451b2]'
                              : 'text-[#67676c]'
                        )}
                      >
                        {row.div}
                      </span>
                    </td>
                    <td
                      className={cn(
                        'px-2 py-2',
                        row.highlight ? 'font-semibold text-[#3c3c43]' : 'text-[#67676c]'
                      )}
                    >
                      {row.ret}
                    </td>
                    <td className="px-2 py-2 text-[#67676c]">{row.trig}</td>
                    <td className="px-2.5 py-2 text-[11.5px] leading-snug text-[#67676c]">
                      {row.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </MagicCard>
    </div>
  );
}

export function BibtexCard() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BIBTEX_CITATION);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <MagicCard className="p-4 sm:p-5">
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span className="text-[13px] font-medium text-[#3c3c43]">BibTeX</span>
        <button
          type="button"
          onClick={handleCopy}
          className="cursor-pointer rounded-lg border border-[#e2e2e3] bg-white px-3 py-1 text-[12px] font-medium text-[#3c3c43] transition-colors hover:border-[#c9cdf5] hover:bg-[#e9eaff]/50 hover:text-[#3451b2]"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre
        className="overflow-x-auto rounded-xl border border-[#e2e2e3] bg-[#f6f6f7] p-3.5 text-[12.5px] leading-relaxed text-[#3c3c43]"
        style={{ fontFamily: 'var(--font-sans)' }}
      >
        {BIBTEX_CITATION}
      </pre>
    </MagicCard>
  );
}
