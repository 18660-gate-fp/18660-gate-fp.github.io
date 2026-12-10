'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export interface SectionItem {
  id: string;
  label: string;
}

const SECTIONS: SectionItem[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'abstract', label: 'Abstract' },
  { id: 'analysis', label: 'Diagnosis' },
  { id: 'method', label: 'Gate-FP Method' },
  { id: 'results', label: 'Results & Curves' },
  { id: 'rollouts', label: 'Rollout Renders' },
];

export function FloatingSectionNav() {
  const [activeId, setActiveId] = useState<string>('overview');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const updateActive = () => {
      const scrollY = window.scrollY + 180;
      let current = SECTIONS[0].id;
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= scrollY) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  return (
    <aside
      aria-label="Page sections"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 lg:block"
    >
      <div className="relative flex items-center">
        {/* Collapsed minimal Codex-style indicator rail */}
        <div
          className={cn(
            'flex flex-col gap-2.5 rounded-full border border-transparent px-2 py-3 transition-opacity duration-200',
            open ? 'opacity-0 pointer-events-none' : 'opacity-100'
          )}
        >
          {SECTIONS.map((sec) => {
            const isActive = sec.id === activeId;
            return (
              <span
                key={sec.id}
                className={cn(
                  'block rounded-full transition-all duration-200',
                  isActive ? 'h-[2.5px] w-5 bg-[#3451b2]' : 'h-[2px] w-3 bg-[#c2c2c4]'
                )}
              />
            );
          })}
        </div>

        {/* Expanded floating panel on hover */}
        <div
          className={cn(
            'absolute left-0 top-1/2 w-[196px] -translate-y-1/2 rounded-2xl border border-[#e2e2e3] bg-white/95 p-2 shadow-[0_10px_30px_rgba(60,60,67,0.09)] backdrop-blur-md transition-all duration-200',
            open
              ? 'pointer-events-auto translate-x-0 opacity-100'
              : 'pointer-events-none -translate-x-2 opacity-0'
          )}
        >
          <ul className="space-y-0.5">
            {SECTIONS.map((sec) => {
              const isActive = sec.id === activeId;
              return (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    onClick={() => setActiveId(sec.id)}
                    className={cn(
                      'bg-none hover:bg-none flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[13px] transition-colors',
                      isActive
                        ? 'bg-[#e9eaff] font-medium text-[#3451b2]'
                        : 'text-[#67676c] hover:bg-[#f6f6f7] hover:text-[#3c3c43]'
                    )}
                  >
                    <span
                      className={cn(
                        'h-1.5 w-1.5 shrink-0 rounded-full',
                        isActive ? 'bg-[#3451b2]' : 'bg-[#c2c2c4]'
                      )}
                    />
                    <span className="truncate">{sec.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </aside>
  );
}
