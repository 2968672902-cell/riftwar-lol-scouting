import { Activity, Clock, Map as MapIcon } from 'lucide-react';
import { useState } from 'react';
import type { Lang, ProTeam } from '../types';
import { ChampAvatar } from './ChampAvatar';
import { type MapLayer, RiftMapSvg } from './RiftMapSvg';

interface MacroTelemetryViewProps {
  ourTeam: ProTeam;
  oppTeam: ProTeam;
  lang: Lang;
}

const MINUTES = [0, 5, 10, 15, 20, 25, 30, 35];

export function MacroTelemetryView({ ourTeam, oppTeam, lang }: MacroTelemetryViewProps) {
  const zh = lang === 'zh';
  const [focusTeam, setFocusTeam] = useState<'opp' | 'ours'>('opp');
  const [layer, setLayer] = useState<MapLayer>('pathing');
  const activeTeam = focusTeam === 'opp' ? oppTeam : ourTeam;

  // Build SVG Gold Diff Trajectory Chart (-2000 to +8000)
  const w = 520;
  const h = 210;
  const pad = { l: 48, r: 18, t: 18, b: 28 };
  const minY = -1000;
  const maxY = 8000;
  const xFor = (idx: number) => pad.l + (idx / (MINUTES.length - 1)) * (w - pad.l - pad.r);
  const yFor = (val: number) => pad.t + (1 - (val - minY) / (maxY - minY)) * (h - pad.t - pad.b);

  const lineFor = (curve: number[]) =>
    curve.map((v, i) => `${xFor(i).toFixed(1)},${yFor(v).toFixed(1)}`).join(' ');

  return (
    <div className="view-stack">
      <div className="brief-grid">
        {/* Interactive Summoner's Rift Tactical Map */}
        <div className="panel">
          <div className="panel-hdr" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <MapIcon size={16} color="#00AEEF" />
              <span>{zh ? '召唤师峡谷宏观战术热图' : "Summoner's Rift Tactical Telemetry"}</span>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <div className="seg-tabs">
                <button className={`seg-btn ${focusTeam === 'ours' ? 'active' : ''}`} onClick={() => setFocusTeam('ours')}>
                  {ourTeam.tag}
                </button>
                <button className={`seg-btn ${focusTeam === 'opp' ? 'active' : ''}`} onClick={() => setFocusTeam('opp')}>
                  {oppTeam.tag}
                </button>
              </div>
              <div className="seg-tabs">
                {(['pathing', 'vision', 'objectives'] as MapLayer[]).map((m) => (
                  <button key={m} className={`seg-btn ${layer === m ? 'active' : ''}`} onClick={() => setLayer(m)}>
                    {m === 'pathing' ? (zh ? '路径' : 'Path') : m === 'vision' ? (zh ? '视野' : 'Vision') : zh ? '资源' : 'Obj'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <RiftMapSvg team={activeTeam} layer={layer} lang={lang} />

          {/* Clear Timeline Steps */}
          <div className="path-steps">
            {activeTeam.macro.earlyPath.map((n, i) => (
              <div key={i} className="path-step-chip">
                <span className="mono-gold">{n.time}</span>
                <span>{n.label[lang]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Gold Trajectory + Game-Length Win Rate Curve */}
        <div className="view-stack">
          <div className="panel">
            <div className="panel-hdr">
              <Activity size={16} color="#C8AA6E" />
              <span>{zh ? '0–35 分钟场均经济领先曲线 (Gold Diff)' : '0–35 Min Gold-Diff Trajectory'}</span>
            </div>
            <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
              {[0, 2000, 4000, 6000].map((v) => (
                <g key={v}>
                  <line x1={pad.l} y1={yFor(v)} x2={w - pad.r} y2={yFor(v)} stroke="rgba(148,163,184,0.16)" strokeDasharray={v === 0 ? '' : '3 3'} />
                  <text x={pad.l - 6} y={yFor(v) + 3} textAnchor="end" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    {v === 0 ? '0' : `+${v / 1000}k`}
                  </text>
                </g>
              ))}
              {MINUTES.map((m, i) => (
                <text key={m} x={xFor(i)} y={h - 6} textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  {m}m
                </text>
              ))}
              <polyline points={lineFor(ourTeam.macro.goldCurve)} fill="none" stroke={ourTeam.accent} strokeWidth="2.8" />
              <polyline points={lineFor(oppTeam.macro.goldCurve)} fill="none" stroke={oppTeam.accent} strokeWidth="2.8" strokeDasharray="6 3" />
              {ourTeam.macro.goldCurve.map((v, i) => (
                <circle key={`o${i}`} cx={xFor(i)} cy={yFor(v)} r="3.4" fill={ourTeam.accent} />
              ))}
              {oppTeam.macro.goldCurve.map((v, i) => (
                <circle key={`e${i}`} cx={xFor(i)} cy={yFor(v)} r="3.4" fill={oppTeam.accent} />
              ))}
            </svg>
            <div style={{ display: 'flex', gap: 16, fontSize: 11, fontFamily: '"JetBrains Mono", monospace', marginTop: 6 }}>
              <span style={{ color: ourTeam.accent }}>━━ {ourTeam.name} ({ourTeam.tag})</span>
              <span style={{ color: oppTeam.accent }}>╌╌ {oppTeam.name} ({oppTeam.tag})</span>
            </div>
          </div>

          <div className="panel">
            <div className="panel-hdr">
              <Clock size={16} color="#38BDF8" />
              <span>{zh ? '对局时长阶段胜率对比' : 'Win Rate by Game Duration Phase'}</span>
            </div>
            {[
              { label: zh ? '前期速推 (< 26m)' : 'Early (< 26m)', o: ourTeam.macro.earlyWr, e: oppTeam.macro.earlyWr },
              { label: zh ? '中期团战 (26–33m)' : 'Mid (26–33m)', o: ourTeam.macro.midWr, e: oppTeam.macro.midWr },
              { label: zh ? '后期决战 (> 33m)' : 'Late (> 33m)', o: ourTeam.macro.lateWr, e: oppTeam.macro.lateWr }
            ].map((row) => (
              <div key={row.label} className="phase-row">
                <div className="phase-label">{row.label}</div>
                <div className="phase-bars">
                  <div className="phase-bar-line">
                    <span className="mono-xs" style={{ width: 32, color: ourTeam.accent }}>{ourTeam.tag}</span>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: `${row.o}%`, background: ourTeam.accent }} />
                    </div>
                    <span className="mono-xs">{row.o}%</span>
                  </div>
                  <div className="phase-bar-line">
                    <span className="mono-xs" style={{ width: 32, color: oppTeam.accent }}>{oppTeam.tag}</span>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: `${row.e}%`, background: oppTeam.accent }} />
                    </div>
                    <span className="mono-xs">{row.e}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Match History Series Log (Updates dynamically on GRID JSON import!) */}
      <div className="panel">
        <div className="panel-hdr">
          <span>{zh ? `${activeTeam.name} 近期正式赛记录（支持 GRID 实时导入）` : `${activeTeam.name} Recent Official Match Log (GRID-Synced)`}</span>
        </div>
        <div className="match-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>{zh ? '日期 / 赛事' : 'DATE / EVENT'}</th>
                <th>{zh ? '对手' : 'VS'}</th>
                <th>{zh ? '选边 / 赛果' : 'SIDE / RES'}</th>
                <th>{zh ? '时长' : 'DUR'}</th>
                <th>GD@15</th>
                <th>{zh ? '虫 / 龙 / 纳什' : 'GRUB / DRK / BAR'}</th>
                <th>{zh ? '选用阵容' : 'DRAFTED COMP'}</th>
                <th>SOURCE</th>
              </tr>
            </thead>
            <tbody>
              {activeTeam.recentMatches.map((m) => (
                <tr key={m.id}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{m.date}</div>
                    <div className="muted-xs">{m.tournament}</div>
                  </td>
                  <td><strong>{m.opponentTag}</strong></td>
                  <td>
                    <span className={`pill ${m.side === 'blue' ? 'cyan' : 'red'}`}>{m.side.toUpperCase()}</span>{' '}
                    <span className={`pill ${m.win ? 'green' : 'neutral'}`}>{m.win ? 'WIN' : 'LOSS'}</span>
                  </td>
                  <td className="mono-sm">{m.durationMin}m</td>
                  <td className="mono-sm" style={{ color: m.gd15 >= 0 ? '#4ADE80' : '#FB7185' }}>
                    {m.gd15 >= 0 ? `+${m.gd15}` : m.gd15}
                  </td>
                  <td className="mono-sm">{m.grubs} / {m.drakes} / {m.barons}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      {m.picks.map((cid) => <ChampAvatar key={cid} champId={cid} size={26} />)}
                    </div>
                  </td>
                  <td>
                    <span className={`pill ${m.source === 'GRID' ? 'gold' : 'neutral'}`}>{m.source}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
