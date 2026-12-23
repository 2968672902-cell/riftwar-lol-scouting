import type { Lang, ProTeam } from '../types';

export type MapLayer = 'pathing' | 'vision' | 'objectives';

interface RiftMapSvgProps {
  team: ProTeam;
  layer: MapLayer;
  lang: Lang;
  compact?: boolean;
}

export function RiftMapSvg({ team, layer, lang, compact = false }: RiftMapSvgProps) {
  const zh = lang === 'zh';
  const pathPoints = team.macro.earlyPath.map((n) => `${n.x},${n.y}`).join(' ');

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: compact ? 320 : 440, margin: '0 auto' }}>
      <svg
        viewBox="0 0 100 100"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          borderRadius: 10,
          border: '1px solid rgba(200, 170, 110, 0.35)',
          background: '#071221',
          boxShadow: 'inset 0 0 28px rgba(0,0,0,0.65)'
        }}
      >
        <defs>
          <radialGradient id="blueBase" cx="10%" cy="90%" r="32%">
            <stop offset="0%" stopColor="#00AEEF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#00AEEF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="redBase" cx="90%" cy="10%" r="32%">
            <stop offset="0%" stopColor="#E11D48" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#E11D48" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="riverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0284C7" stopOpacity="0.32" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#0369A1" stopOpacity="0.32" />
          </linearGradient>
        </defs>

        {/* Jungle Quadrants */}
        <rect x="0" y="0" width="100" height="100" fill="#0A192A" />
        <rect x="14" y="14" width="32" height="32" rx="6" fill="#0F2634" opacity="0.72" />
        <rect x="54" y="54" width="32" height="32" rx="6" fill="#0F2634" opacity="0.72" />
        <rect x="54" y="14" width="32" height="32" rx="6" fill="#132234" opacity="0.65" />
        <rect x="14" y="54" width="32" height="32" rx="6" fill="#132234" opacity="0.65" />

        {/* Base glows */}
        <rect x="0" y="0" width="100" height="100" fill="url(#blueBase)" />
        <rect x="0" y="0" width="100" height="100" fill="url(#redBase)" />

        {/* River (Top-Left to Bottom-Right) */}
        <path d="M 14 14 Q 36 35 50 50 Q 65 65 86 86" stroke="url(#riverGrad)" strokeWidth="7.5" fill="none" strokeLinecap="round" />

        {/* 3 Lanes (Top, Mid, Bot) */}
        <path d="M 10 86 L 10 10 L 86 10" stroke="#223750" strokeWidth="4.2" fill="none" strokeLinejoin="round" />
        <path d="M 14 90 L 90 90 L 90 14" stroke="#223750" strokeWidth="4.2" fill="none" strokeLinejoin="round" />
        <line x1="12" y1="88" x2="88" y2="12" stroke="#223750" strokeWidth="4.0" />

        {/* Baron/Grub & Drake Pits */}
        <circle cx="34" cy="30" r="4.6" fill="#1E1034" stroke="#A855F7" strokeWidth="0.9" />
        <circle cx="66" cy="70" r="4.6" fill="#2A140A" stroke="#F97316" strokeWidth="0.9" />

        {/* Nexus markers */}
        <circle cx="11" cy="89" r="3.4" fill="#00AEEF" />
        <circle cx="89" cy="11" r="3.4" fill="#E11D48" />

        {/* LAYER 1: Jungle Pathing + Early Gank Heatmap */}
        {layer === 'pathing' && (
          <g>
            {/* Early Gank Lane Heat Bubbles */}
            {team.macro.gankZones.map((gz) => (
              <g key={gz.lane}>
                <circle
                  cx={gz.x}
                  cy={gz.y}
                  r={5.5 + gz.pct * 0.14}
                  fill={team.accent}
                  opacity="0.22"
                />
                <circle
                  cx={gz.x}
                  cy={gz.y}
                  r={4.2}
                  fill="#071221"
                  stroke={team.accent}
                  strokeWidth="1.1"
                />
                <text
                  x={gz.x}
                  y={gz.y + 1.2}
                  textAnchor="middle"
                  fill="#F8FAFC"
                  fontSize="3.2"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {gz.pct}%
                </text>
                <text
                  x={gz.x}
                  y={gz.y + 7.2}
                  textAnchor="middle"
                  fill="#CBD5E1"
                  fontSize="2.7"
                  fontWeight="600"
                >
                  {gz.lane}
                </text>
              </g>
            ))}

            {/* Animated Dashed Early Clear Path */}
            <polyline
              points={pathPoints}
              fill="none"
              stroke="#FACC15"
              strokeWidth="1.4"
              strokeDasharray="2.4 1.6"
              strokeLinecap="round"
            />
            {team.macro.earlyPath.map((node, idx) => (
              <g key={idx}>
                <circle cx={node.x} cy={node.y} r="2.3" fill="#FACC15" stroke="#071221" strokeWidth="0.7" />
                <text
                  x={node.x + (node.x > 68 ? -3.5 : 3.5)}
                  y={node.y - 2.2}
                  textAnchor={node.x > 68 ? 'end' : 'start'}
                  fill="#FEF08A"
                  fontSize="2.7"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.time}
                </text>
              </g>
            ))}
          </g>
        )}

        {/* LAYER 2: Vision & Ward Control Hotspots */}
        {layer === 'vision' && (
          <g>
            {team.macro.wardHotspots.map((w, idx) => {
              const col = w.type === 'control' ? '#F43F5E' : w.type === 'deep' ? '#38BDF8' : '#4ADE80';
              return (
                <g key={idx}>
                  <circle cx={w.x} cy={w.y} r={5 + w.intensity * 6.5} fill={col} opacity={0.2 * w.intensity} />
                  <circle cx={w.x} cy={w.y} r={3.6} fill={col} opacity="0.45" />
                  <circle cx={w.x} cy={w.y} r="1.8" fill="#FFFFFF" stroke={col} strokeWidth="0.9" />
                  <text
                    x={w.x}
                    y={w.y + 6.5}
                    textAnchor="middle"
                    fill="#F0E6D2"
                    fontSize="2.6"
                    fontWeight="600"
                  >
                    {w.label[lang]}
                  </text>
                </g>
              );
            })}
          </g>
        )}

        {/* LAYER 3: Objective Pit Dominance */}
        {layer === 'objectives' && (
          <g>
            {/* Voidgrubs / Baron Pit */}
            <circle cx="34" cy="30" r="11" fill="#A855F7" opacity="0.22" />
            <text x="34" y="25.5" textAnchor="middle" fill="#E9D5FF" fontSize="2.8" fontWeight="700">
              {zh ? '六虫 / 大龙' : 'GRUBS / BARON'}
            </text>
            <text x="34" y="31.5" textAnchor="middle" fill="#FFFFFF" fontSize="4.2" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              {team.macro.sixGrubRate}% / {team.macro.baronRate}%
            </text>
            <text x="34" y="36" textAnchor="middle" fill="#C4B5FD" fontSize="2.5">
              {zh ? `先锋 ${team.macro.heraldRate}%` : `Herald ${team.macro.heraldRate}%`}
            </text>

            {/* Drake Pit */}
            <circle cx="66" cy="70" r="11" fill="#F97316" opacity="0.22" />
            <text x="66" y="65.5" textAnchor="middle" fill="#FED7AA" fontSize="2.8" fontWeight="700">
              {zh ? '首龙 / 厄塔汗' : '1ST DRAKE / ATAKHAN'}
            </text>
            <text x="66" y="71.5" textAnchor="middle" fill="#FFFFFF" fontSize="4.2" fontWeight="800" fontFamily="JetBrains Mono, monospace">
              {team.macro.firstDrakeRate}% / {team.macro.atakhanRate}%
            </text>
            <text x="66" y="76" textAnchor="middle" fill="#FDBA74" fontSize="2.5">
              {zh ? `一血塔 ${team.macro.firstTowerRate}%` : `1st Tower ${team.macro.firstTowerRate}%`}
            </text>
          </g>
        )}
      </svg>

      {/* Compact legend under map */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 8,
          marginTop: 8,
          fontSize: 11,
          color: '#94A3B8',
          fontFamily: '"JetBrains Mono", monospace'
        }}
      >
        <span>
          {layer === 'pathing'
            ? zh
              ? '虚线: 0–4m 刷野路径 · 圆圈: 0–10m 抓人占比'
              : 'Dashed: 0–4m clear · Bubbles: 0–10m gank %'
            : layer === 'vision'
              ? zh
                ? '红: 真眼 · 蓝: 入侵深眼 · 绿: 常规视野'
                : 'Red: Control · Cyan: Deep · Green: Stealth'
              : zh
                ? '实时资源坑控率（巢虫 / 小龙 / 厄塔汗 / 大龙）'
                : 'Live pit control (Grubs / Drake / Atakhan / Baron)'}
        </span>
      </div>
    </div>
  );
}
