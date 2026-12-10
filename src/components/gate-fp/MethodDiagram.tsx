'use client';

import { useMemo, useState } from 'react';

const STAGE_INFO = [
  {
    id: 'rollout',
    title: '1. Short-Window Rollout',
    desc: 'Unroll H steps from s_t to window end s_b with an O(H) reverse-AD graph.',
    x1: 0,
    x2: 88,
  },
  {
    id: 'shac',
    title: '2. SHAC Gradient',
    desc: 'Critic bootstrap V_φ(s_b) pulls back error e_w = ∇V_φ − ∇V (60–74% grad error vs. 4–16% value error).',
    x1: 100,
    x2: 228,
  },
  {
    id: 'gate',
    title: '3. Safety Gate',
    desc: '2 forward CRN rollouts at θ ± h u_SHAC estimate κ̂₁ = (J₊ − J₋)/2h; triggers calibration only when κ̂₁ ≤ 0.',
    x1: 240,
    x2: 366,
  },
  {
    id: 'subspace',
    title: '4. Subspace Calibration',
    desc: 'Orthonormalize Q = orth[u_SHAC, base, tail_{1:G}], probe κ̂_j, form ĝ_FP = Σ q_j κ̂_j, and preserve ‖ĝ_SHAC‖ for Adam.',
    x1: 386,
    x2: 504,
  },
] as const;

export function MethodDiagram() {
  const [hoveredStage, setHoveredStage] = useState<string | null>(null);

  const surfPt = (u: number, v: number): [number, number] => {
    const h = Math.exp(-1.55 * u * u - 1.2 * v * v) * 26 - 4.5 * u * v;
    return [
      Number((303 + u * 44 + v * 11).toFixed(2)),
      Number((90 - h - v * 9).toFixed(2)),
    ];
  };

  const { meshPaths, slicePath, p1a, p1b, p2a, p2b } = useMemo(() => {
    const meshes: string[] = [];
    for (let vi = -3; vi <= 3; vi++) {
      if (vi === 0) continue;
      const v = vi / 3;
      let d = '';
      for (let ui = 0; ui <= 24; ui++) {
        const [x, y] = surfPt(-1 + (2 * ui) / 24, v);
        d += `${ui ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`;
      }
      meshes.push(d);
    }
    for (let ui = -4; ui <= 4; ui++) {
      const u = ui / 4;
      let d = '';
      for (let vi = 0; vi <= 12; vi++) {
        const [x, y] = surfPt(u, -1 + (2 * vi) / 12);
        d += `${vi ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`;
      }
      meshes.push(d);
    }
    const slicePts: [number, number][] = [];
    for (let i = 0; i <= 40; i++) {
      slicePts.push(surfPt(-1 + (2 * i) / 40, 0));
    }
    const sPath = slicePts
      .map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`)
      .join('');
    return {
      meshPaths: meshes,
      slicePath: sPath,
      p1a: slicePts[6],
      p1b: slicePts[13],
      p2a: slicePts[26],
      p2b: slicePts[34],
    };
  }, []);

  const activeInfo = STAGE_INFO.find((s) => s.id === hoveredStage);
  const frames = ['s_stand', 's0', 's1', 's2'];
  const fy = [22, 58, 94, 130];

  const RED = '#d5393e';
  const RED_T = '#fbe9ea';
  const BLUE = '#3451b2';
  const BLUE_MID = '#5672cd';
  const BLUE_T = '#e9eaff';
  const GRAY = '#f4f4f5';
  const INK = '#3c3c43';
  const FG = '#18181b';
  const MUTED = '#71717a';
  const AR = '#52525b';

  return (
    <div className="space-y-2">
      <svg
        viewBox="0 0 504 168"
        className="w-full select-none overflow-visible"
        style={{ fontFamily: 'var(--font-sans)' }}
        onMouseLeave={() => setHoveredStage(null)}
      >
        <defs>
          <marker id="ar-gray" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto">
            <path d="M0,1 L9,5 L0,9 z" fill={AR} />
          </marker>
          <marker id="ar-blue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto">
            <path d="M0,1 L9,5 L0,9 z" fill={BLUE} />
          </marker>
          <marker id="ar-red" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto">
            <path d="M0,1 L9,5 L0,9 z" fill={RED} />
          </marker>
          <marker id="ar-fg" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto">
            <path d="M0,1 L9,5 L0,9 z" fill={FG} />
          </marker>
          {fy.map((_, i) => (
            <clipPath key={i} id={`clip-r-${i}`}>
              <rect x={16} y={fy[i]} width={66} height={30} rx={3.2} />
            </clipPath>
          ))}
        </defs>

        {/* Column headers */}
        {STAGE_INFO.map((col, idx) => {
          const labels = ['Rollout', 'SHAC gradient', 'Safety gate', 'Subspace calibration'];
          const dim = hoveredStage !== null && hoveredStage !== col.id;
          return (
            <g key={col.id} opacity={dim ? 0.38 : 1} className="transition-opacity duration-200">
              <text
                x={(col.x1 + col.x2) / 2}
                y={9.5}
                fontSize={8.2}
                fontWeight={600}
                fill={hoveredStage === col.id ? BLUE : FG}
                textAnchor="middle"
              >
                {labels[idx]}
              </text>
              <line x1={col.x1} y1={14.5} x2={col.x2} y2={14.5} stroke={INK} strokeWidth={0.6} />
            </g>
          );
        })}

        {/* Stage 1: Rollout */}
        <g opacity={hoveredStage && hoveredStage !== 'rollout' ? 0.35 : 1} className="transition-opacity duration-200">
          {[2, 1].map((k) => (
            <rect
              key={k}
              x={16 + k * 2.4}
              y={22 - k * 1.4}
              width={66}
              height={138}
              rx={3.5}
              fill={k === 2 ? '#fafafa' : GRAY}
              stroke="#d4d4d8"
              strokeWidth={0.55}
            />
          ))}
          {fy.map((y, i) => (
            <g key={i}>
              <g clipPath={`url(#clip-r-${i})`}>
                <rect x={16} y={y} width={66} height={30} fill="#fff" />
                <image
                  href={`/gate-fp/hopper/${frames[i]}.png`}
                  x={16}
                  y={y - 1}
                  width={66}
                  height={32}
                  preserveAspectRatio="xMidYMid meet"
                />
                {i === 3 && <rect x={16} y={y} width={66} height={30} fill={RED} opacity={0.11} />}
              </g>
              <rect
                x={16}
                y={y}
                width={66}
                height={30}
                rx={3.2}
                fill="none"
                stroke={i === 3 ? RED : '#d4d4d8'}
                strokeWidth={i === 3 ? 0.95 : 0.65}
              />
              {i < 3 && (
                <line
                  x1={49}
                  y1={y + 30.5}
                  x2={49}
                  y2={fy[i + 1] - 0.5}
                  stroke={AR}
                  strokeWidth={0.75}
                  markerEnd="url(#ar-gray)"
                />
              )}
            </g>
          ))}
          <line x1={8.5} y1={24} x2={8.5} y2={158} stroke="#a1a1aa" strokeWidth={0.6} strokeDasharray="1.5 1.5" />
          <line x1={8.5} y1={22} x2={11.5} y2={22} stroke="#a1a1aa" strokeWidth={0.6} />
          <line x1={8.5} y1={160} x2={11.5} y2={160} stroke="#a1a1aa" strokeWidth={0.6} />
          <text x={4.5} y={39} fontSize={7.2} fill={INK} textAnchor="middle" className="math">
            <tspan fontStyle="italic">s</tspan><tspan dy={1.5} fontSize={5.4} fontStyle="italic">t</tspan>
          </text>
          <text x={4.5} y={92} fontSize={7.2} fill={INK} textAnchor="middle" className="math" fontStyle="italic">H</text>
          <text x={4.5} y={147} fontSize={7.2} fill={RED} textAnchor="middle" className="math">
            <tspan fontStyle="italic">s</tspan><tspan dy={1.5} fontSize={5.4} fontStyle="italic">b</tspan>
          </text>
          <polyline points="82,145 93.5,145 93.5,31 100,31" fill="none" stroke={AR} strokeWidth={0.8} markerEnd="url(#ar-gray)" />
        </g>

        {/* Stage 2: SHAC gradient */}
        <g opacity={hoveredStage && hoveredStage !== 'shac' ? 0.35 : 1} className="transition-opacity duration-200">
          <rect x={100} y={22} width={128} height={18} rx={3.5} fill={RED_T} />
          <text x={164} y={33.8} fontSize={7.2} fill={INK} textAnchor="middle">
            Critic bootstrap{' '}
            <tspan className="math" fontStyle="italic">V</tspan>
            <tspan className="math" dy={1.5} fontSize={5.4}>φ</tspan>
            <tspan className="math" dy={-1.5}>(</tspan>
            <tspan className="math" fontStyle="italic">s</tspan>
            <tspan className="math" dy={1.5} fontSize={5.4} fontStyle="italic">b</tspan>
            <tspan className="math" dy={-1.5}>)</tspan>
          </text>
          <line x1={164} y1={40} x2={164} y2={46} stroke={AR} strokeWidth={0.8} markerEnd="url(#ar-gray)" />

          <rect x={100} y={46} width={128} height={86} rx={3.5} fill={GRAY} />
          <polygon points="106,92 126,83 156,86 136,95" fill="#e4e4e7" fillOpacity={0.45} stroke="#d4d4d8" strokeWidth={0.45} />
          <line x1={131} y1={90} x2={131} y2={56} stroke="#d4d4d8" strokeWidth={0.45} strokeDasharray="1.4 1.2" />
          <line x1={151} y1={65} x2={114.2} y2={61} stroke={RED} strokeWidth={0.8} strokeDasharray="2 1.3" />
          <line x1={131} y1={90} x2={113} y2={61} stroke={RED} strokeWidth={1.15} markerEnd="url(#ar-red)" />
          <line x1={131} y1={90} x2={151} y2={65} stroke={FG} strokeWidth={1.15} markerEnd="url(#ar-fg)" />
          <text x={112} y={58} fontSize={7} fill={RED} textAnchor="middle" className="math">
            ∇<tspan fontStyle="italic">V</tspan><tspan dy={1.5} fontSize={5.2}>φ</tspan>
          </text>
          <text x={151} y={60.5} fontSize={7} fill={FG} textAnchor="middle" className="math">
            ∇<tspan fontStyle="italic">V</tspan>
          </text>
          <text x={132} y={56} fontSize={7.2} fill={RED} textAnchor="middle" className="math">
            <tspan fontStyle="italic">e</tspan><tspan dy={1.5} fontSize={5.2} fontStyle="italic">w</tspan>
          </text>

          <line x1={162} y1={51} x2={162} y2={96} stroke="#e4e4e7" strokeWidth={0.6} />
          <polygon points="165,92 183,84 223,86 205,94" fill="#e4e4e7" fillOpacity={0.45} stroke="#d4d4d8" strokeWidth={0.45} />
          <line x1={169} y1={90} x2={186} y2={86} stroke={FG} strokeWidth={1.0} markerEnd="url(#ar-fg)" />
          <line x1={186} y1={86} x2={194} y2={74} stroke={RED} strokeWidth={0.9} markerEnd="url(#ar-red)" />
          <line x1={194} y1={74} x2={206} y2={66} stroke={RED} strokeWidth={0.9} markerEnd="url(#ar-red)" />
          <line x1={206} y1={66} x2={221} y2={63} stroke={RED} strokeOpacity={0.7} strokeWidth={0.9} markerEnd="url(#ar-red)" />
          <line x1={169} y1={90} x2={221} y2={63} stroke={RED} strokeWidth={0.85} strokeDasharray="2.2 1.4" markerEnd="url(#ar-red)" />
          <text x={177} y={94.5} fontSize={5.8} fill={FG} textAnchor="middle">base</text>
          <text x={192} y={64} fontSize={6.2} fill={RED} textAnchor="middle" className="math">∑ tail<tspan dy={1.5} fontSize={4.8} fontStyle="italic">w</tspan></text>
          <text x={207} y={83} fontSize={6.8} fill={RED} textAnchor="middle" className="math"><tspan fontStyle="italic">ĝ</tspan><tspan dy={1.5} fontSize={5}>SHAC</tspan></text>

          <line x1={108} y1={100} x2={220} y2={100} stroke="#e4e4e7" strokeWidth={0.6} />
          <text x={164} y={108.5} fontSize={6.3} fill={MUTED} textAnchor="middle">relative error</text>
          <text x={108} y={119.2} fontSize={6.8} fill="#71717a" className="math"><tspan fontStyle="italic">V</tspan><tspan dy={1.4} fontSize={5}>φ</tspan></text>
          <rect x={128} y={115.4} width={58 * 0.16} height={3.2} rx={1} fill="#71717a" />
          <text x={220} y={119.2} fontSize={6.6} fontWeight={500} fill="#71717a" textAnchor="end">4–16%</text>

          <text x={108} y={128.2} fontSize={6.8} fill={RED} className="math">∇<tspan fontStyle="italic">V</tspan><tspan dy={1.4} fontSize={5}>φ</tspan></text>
          <rect x={128} y={124.4} width={58 * 0.74} height={3.2} rx={1} fill={RED} />
          <text x={220} y={128.2} fontSize={6.6} fontWeight={500} fill={RED} textAnchor="end">60–74%</text>

          <line x1={164} y1={132} x2={164} y2={138} stroke={AR} strokeWidth={0.8} markerEnd="url(#ar-gray)" />
          <rect x={100} y={138} width={128} height={22} rx={3.5} fill={RED_T} />
          <text x={164} y={152} fontSize={7.5} fill={FG} textAnchor="middle" className="math">
            <tspan fontStyle="italic">ĝ</tspan><tspan dy={1.5} fontSize={5.4}>SHAC</tspan><tspan dy={-1.5}> = base + ∑</tspan><tspan dy={1.5} fontSize={5.4} fontStyle="italic">w</tspan><tspan dy={-1.5}> tail</tspan><tspan dy={1.5} fontSize={5.4} fontStyle="italic">w</tspan>
          </text>
          <polyline points="228,149 234,149 234,31 240,31" fill="none" stroke={AR} strokeWidth={0.8} markerEnd="url(#ar-gray)" />
        </g>

        {/* Stage 3: Safety gate */}
        <g opacity={hoveredStage && hoveredStage !== 'gate' ? 0.35 : 1} className="transition-opacity duration-200">
          <rect x={240} y={22} width={126} height={18} rx={3.5} fill={GRAY} />
          <text x={303} y={33.8} fontSize={7.2} fill={INK} textAnchor="middle">
            2 rollouts at{' '}
            <tspan className="math" fontStyle="italic">θ ± h u</tspan>
            <tspan className="math" dy={1.5} fontSize={5.2}>SHAC</tspan>
          </text>
          <line x1={303} y1={40} x2={303} y2={46} stroke={AR} strokeWidth={0.8} markerEnd="url(#ar-gray)" />

          <rect x={240} y={46} width={126} height={60} rx={3.5} fill={GRAY} />
          {meshPaths.map((d, i) => (
            <path key={i} d={d} fill="none" stroke="#d4d4d8" strokeWidth={0.45} />
          ))}
          <path d={slicePath} fill="none" stroke={FG} strokeWidth={1.15} />
          <line
            x1={p1a[0] - 4}
            y1={p1a[1] - (4 * (p1b[1] - p1a[1])) / (p1b[0] - p1a[0])}
            x2={p1b[0] + 4}
            y2={p1b[1] + (4 * (p1b[1] - p1a[1])) / (p1b[0] - p1a[0])}
            stroke="#3f3f46"
            strokeWidth={0.9}
          />
          <circle cx={p1a[0]} cy={p1a[1]} r={1.9} fill="#fff" stroke="#3f3f46" strokeWidth={0.9} />
          <circle cx={p1b[0]} cy={p1b[1]} r={1.9} fill="#fff" stroke="#3f3f46" strokeWidth={0.9} />
          <text x={271} y={89} fontSize={6.2} fontWeight={600} fill="#3f3f46">&gt; 0</text>

          <line
            x1={p2a[0] - 0.4 * (p2b[0] - p2a[0])}
            y1={p2a[1] - 0.4 * (p2b[1] - p2a[1])}
            x2={p2b[0] + 0.5 * (p2b[0] - p2a[0])}
            y2={p2b[1] + 0.5 * (p2b[1] - p2a[1])}
            stroke={RED}
            strokeWidth={0.95}
          />
          <circle cx={p2a[0]} cy={p2a[1]} r={2.0} fill="#fff" stroke={RED} strokeWidth={0.95} />
          <circle cx={p2b[0]} cy={p2b[1]} r={2.0} fill="#fff" stroke={RED} strokeWidth={0.95} />
          <text x={p2a[0] - 2} y={100.5} fontSize={6.8} fill={INK} textAnchor="middle" className="math">−<tspan fontStyle="italic">h</tspan></text>
          <text x={p2b[0] + 1} y={100.5} fontSize={6.8} fill={INK} textAnchor="middle" className="math">+<tspan fontStyle="italic">h</tspan></text>
          <text x={345} y={71} fontSize={6.2} fontWeight={600} fill={RED}>≤ 0</text>
          <text x={246} y={56.5} fontSize={7.2} fill={FG} className="math"><tspan fontStyle="italic">J</tspan>(<tspan fontStyle="italic">θ</tspan>)</text>

          <line x1={303} y1={106} x2={303} y2={112} stroke={AR} strokeWidth={0.8} markerEnd="url(#ar-gray)" />
          <rect x={240} y={112} width={126} height={20} rx={3.5} fill={GRAY} />
          <text x={303} y={125} fontSize={7.5} fill={FG} textAnchor="middle" className="math">
            <tspan fontStyle="italic">κ̂</tspan><tspan dy={1.5} fontSize={5.4}>1</tspan><tspan dy={-1.5}> = (</tspan><tspan fontStyle="italic">J</tspan><tspan dy={1.5} fontSize={5.4}>+</tspan><tspan dy={-1.5}> − </tspan><tspan fontStyle="italic">J</tspan><tspan dy={1.5} fontSize={5.4}>−</tspan><tspan dy={-1.5}>) / 2</tspan><tspan fontStyle="italic">h</tspan>
          </text>

          <polyline points="366,122 379,122 379,31 386,31" fill="none" stroke={BLUE} strokeWidth={0.8} markerEnd="url(#ar-blue)" />
          <text x={368} y={130.5} fontSize={6.4} fill={BLUE}>≤ 0</text>
          <text x={0} y={0} fontSize={6.2} fill={BLUE} textAnchor="middle" transform="translate(374.5,76) rotate(-90)">
            14–58% of steps
          </text>
          <polyline points="303,132 303,149 386,149" fill="none" stroke={AR} strokeWidth={0.8} markerEnd="url(#ar-gray)" />
          <text x={307} y={141.5} fontSize={6.4} fill={AR}>&gt; 0</text>
          <text x={344} y={145.5} fontSize={6.6} fill={AR} textAnchor="middle">keep SHAC step</text>
        </g>

        {/* Stage 4: Subspace calibration */}
        <g opacity={hoveredStage && hoveredStage !== 'subspace' ? 0.35 : 1} className="transition-opacity duration-200">
          <rect x={386} y={22} width={118} height={18} rx={3.5} fill={BLUE_T} />
          <text x={445} y={34} fontSize={7} fill={FG} textAnchor="middle" className="math">
            <tspan fontStyle="italic">Q</tspan> = orth[<tspan fontStyle="italic">u</tspan><tspan dy={1.5} fontSize={5}>SHAC</tspan><tspan dy={-1.5}>, base, tail</tspan><tspan dy={1.5} fontSize={5}>1:<tspan fontStyle="italic">G</tspan></tspan><tspan dy={-1.5}>]</tspan>
          </text>
          <line x1={445} y1={40} x2={445} y2={46} stroke={AR} strokeWidth={0.8} markerEnd="url(#ar-gray)" />

          <rect x={386} y={46} width={118} height={60} rx={3.5} fill={BLUE_T} />
          <line x1={404} y1={77} x2={498} y2={77} stroke={MUTED} strokeWidth={0.6} />
          {[
            { v: -21, col: RED },
            { v: 22, col: BLUE },
            { v: -8, col: BLUE_MID },
            { v: -2.0, col: BLUE_MID },
          ].map((b, j) => {
            const x = 410 + j * 22;
            return (
              <g key={j}>
                <rect x={x} y={b.v > 0 ? 77 - b.v : 77} width={11} height={Math.abs(b.v)} fill={b.col} />
                <text x={x + 5.5} y={b.v > 0 ? 85 : 74.2} fontSize={7} fill={INK} textAnchor="middle" className="math">
                  <tspan fontStyle="italic">q</tspan><tspan dy={1.5} fontSize={5}>{j + 1}</tspan>
                </text>
              </g>
            );
          })}
          <text x={392} y={73} fontSize={7.5} fill={FG} className="math">
            <tspan fontStyle="italic">κ̂</tspan><tspan dy={1.5} fontSize={5.4} fontStyle="italic">j</tspan>
          </text>
          <line x1={445} y1={106} x2={445} y2={112} stroke={AR} strokeWidth={0.8} markerEnd="url(#ar-gray)" />

          <rect x={386} y={112} width={118} height={20} rx={3.5} fill={BLUE_T} />
          <text x={445} y={125} fontSize={7.5} fill={BLUE} textAnchor="middle" className="math">
            <tspan fontStyle="italic">ĝ</tspan><tspan dy={1.5} fontSize={5.4}>FP</tspan><tspan dy={-1.5}> = ∑</tspan><tspan dy={1.5} fontSize={5.4} fontStyle="italic">j</tspan><tspan dy={-1.5}> </tspan><tspan fontStyle="italic">q</tspan><tspan dy={1.5} fontSize={5.4} fontStyle="italic">j</tspan><tspan dy={-1.5}> </tspan><tspan fontStyle="italic">κ̂</tspan><tspan dy={1.5} fontSize={5.4} fontStyle="italic">j</tspan>
          </text>
          <line x1={445} y1={132} x2={445} y2={138} stroke={AR} strokeWidth={0.8} markerEnd="url(#ar-gray)" />

          <rect x={386} y={138} width={118} height={22} rx={3.5} fill={BLUE_T} />
          <text x={445} y={147.8} fontSize={7.2} fontWeight={600} fill={BLUE} textAnchor="middle">Adam step</text>
          <text x={445} y={156.8} fontSize={6.8} fill={FG} textAnchor="middle" className="math">
            norm = ‖<tspan fontStyle="italic">ĝ</tspan><tspan dy={1.4} fontSize={5}>SHAC</tspan><tspan dy={-1.4}>‖</tspan>
          </text>
        </g>

        {/* Transparent hover hit-targets per column */}
        {STAGE_INFO.map((col) => (
          <rect
            key={`hit-${col.id}`}
            x={col.x1}
            y={0}
            width={col.x2 - col.x1}
            height={168}
            fill="transparent"
            className="cursor-pointer"
            onMouseEnter={() => setHoveredStage(col.id)}
          />
        ))}
      </svg>
    </div>
  );
}
