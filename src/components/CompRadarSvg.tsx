import type { CompProfile, Lang } from '../types';

interface CompRadarSvgProps {
  blue: CompProfile;
  red: CompProfile;
  blueTag: string;
  redTag: string;
  lang: Lang;
}

const AXES: Array<{ key: keyof Pick<CompProfile, 'engage' | 'pick' | 'poke' | 'scaling' | 'teamfight'>; en: string; zh: string }> = [
  { key: 'engage', en: 'ENGAGE', zh: '强开' },
  { key: 'pick', en: 'PICK', zh: '抓单' },
  { key: 'poke', en: 'POKE', zh: '消耗' },
  { key: 'scaling', en: 'SCALE', zh: '后期' },
  { key: 'teamfight', en: 'FIGHT', zh: '团战' }
];

export function CompRadarSvg({ blue, red, blueTag, redTag, lang }: CompRadarSvgProps) {
  const cx = 110;
  const cy = 96;
  const maxR = 66;

  const ptFor = (axisIdx: number, value: number) => {
    const angle = -Math.PI / 2 + (axisIdx * Math.PI * 2) / AXES.length;
    const r = (Math.max(0, Math.min(10, value)) / 10) * maxR;
    return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r];
  };

  const polyFor = (comp: CompProfile) =>
    AXES.map((a, idx) => ptFor(idx, comp[a.key]).map((v) => v.toFixed(1)).join(',')).join(' ');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <svg viewBox="0 0 220 192" style={{ width: '100%', maxWidth: 230, height: 'auto' }}>
        {/* Grid pentagons */}
        {[2.5, 5, 7.5, 10].map((lvl) => (
          <polygon
            key={lvl}
            points={AXES.map((_, idx) => ptFor(idx, lvl).join(',')).join(' ')}
            fill="none"
            stroke="rgba(148, 163, 184, 0.2)"
            strokeWidth="1"
          />
        ))}
        {/* Spokes & Labels */}
        {AXES.map((a, idx) => {
          const [ex, ey] = ptFor(idx, 10);
          const [lx, ly] = ptFor(idx, 12.1);
          return (
            <g key={a.key}>
              <line x1={cx} y1={cy} x2={ex} y2={ey} stroke="rgba(148, 163, 184, 0.18)" strokeWidth="1" />
              <text
                x={lx}
                y={ly + 3}
                textAnchor="middle"
                fill="#CBD5E1"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                {lang === 'zh' ? a.zh : a.en}
              </text>
            </g>
          );
        })}

        {/* Blue & Red Polygons */}
        <polygon points={polyFor(blue)} fill="rgba(0, 174, 239, 0.28)" stroke="#00AEEF" strokeWidth="2" />
        <polygon points={polyFor(red)} fill="rgba(225, 29, 72, 0.26)" stroke="#F43F5E" strokeWidth="2" />
      </svg>

      <div style={{ display: 'flex', gap: 14, fontSize: 11, fontFamily: '"JetBrains Mono", monospace' }}>
        <span style={{ color: '#38BDF8', fontWeight: 700 }}>■ {blueTag} (BLUE)</span>
        <span style={{ color: '#FB7185', fontWeight: 700 }}>■ {redTag} (RED)</span>
      </div>
    </div>
  );
}
