import { AlertTriangle, Crosshair, Download, FileText, ShieldAlert, Swords, Target } from 'lucide-react';
import { useState } from 'react';
import { CHAMP_BY_ID } from '../data/champions';
import { buildMarkdownReport, generateExecutiveBrief } from '../engine/scoutingAnalytics';
import type { Lang, ProTeam } from '../types';
import { ChampAvatar } from './ChampAvatar';
import { type MapLayer, RiftMapSvg } from './RiftMapSvg';

interface ScoutingBriefViewProps {
  ourTeam: ProTeam;
  oppTeam: ProTeam;
  lang: Lang;
  onJumpToDraft: () => void;
}

export function ScoutingBriefView({ ourTeam, oppTeam, lang, onJumpToDraft }: ScoutingBriefViewProps) {
  const zh = lang === 'zh';
  const [mapLayer, setMapLayer] = useState<MapLayer>('pathing');
  const [exported, setExported] = useState<string | null>(null);
  const brief = generateExecutiveBrief(ourTeam, oppTeam);

  const exportMarkdown = () => {
    const md = buildMarkdownReport(ourTeam, oppTeam);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `RIFTWAR_${ourTeam.tag}_vs_${oppTeam.tag}_ScoutingBrief.md`;
    a.click();
    URL.revokeObjectURL(url);
    setExported(zh ? '已导出 Markdown 战术简报！' : 'Exported Markdown Scouting Brief!');
    window.setTimeout(() => setExported(null), 2600);
  };

  const exportJson = () => {
    const payload = { generatedAt: new Date().toISOString(), ourTeam, oppTeam, brief };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `RIFTWAR_${ourTeam.tag}_vs_${oppTeam.tag}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setExported(zh ? '已导出 JSON 情报数据！' : 'Exported JSON Intelligence Pack!');
    window.setTimeout(() => setExported(null), 2600);
  };

  const kpis: Array<{ label: string; ours: string; opp: string; oursVal: number; oppVal: number; unit?: string }> = [
    { label: zh ? '总胜率' : 'OVERALL WR', ours: `${ourTeam.macro.overallWr}%`, opp: `${oppTeam.macro.overallWr}%`, oursVal: ourTeam.macro.overallWr, oppVal: oppTeam.macro.overallWr },
    { label: zh ? '蓝 / 红胜率' : 'BLUE / RED WR', ours: `${ourTeam.macro.blueWr}% / ${ourTeam.macro.redWr}%`, opp: `${oppTeam.macro.blueWr}% / ${oppTeam.macro.redWr}%`, oursVal: ourTeam.macro.blueWr, oppVal: oppTeam.macro.blueWr },
    { label: 'GD @ 15m', ours: `${ourTeam.macro.gd15 >= 0 ? '+' : ''}${ourTeam.macro.gd15}`, opp: `${oppTeam.macro.gd15 >= 0 ? '+' : ''}${oppTeam.macro.gd15}`, oursVal: ourTeam.macro.gd15, oppVal: oppTeam.macro.gd15 },
    { label: zh ? '六巢虫控率' : '6-GRUB CTRL', ours: `${ourTeam.macro.sixGrubRate}%`, opp: `${oppTeam.macro.sixGrubRate}%`, oursVal: ourTeam.macro.sixGrubRate, oppVal: oppTeam.macro.sixGrubRate },
    { label: zh ? '首龙控率' : '1ST DRAKE', ours: `${ourTeam.macro.firstDrakeRate}%`, opp: `${oppTeam.macro.firstDrakeRate}%`, oursVal: ourTeam.macro.firstDrakeRate, oppVal: oppTeam.macro.firstDrakeRate },
    { label: zh ? '大龙控率' : 'BARON CTRL', ours: `${ourTeam.macro.baronRate}%`, opp: `${oppTeam.macro.baronRate}%`, oursVal: ourTeam.macro.baronRate, oppVal: oppTeam.macro.baronRate }
  ];

  return (
    <div className="view-stack">
      {/* Executive Matchup Headline Banner */}
      <div className="panel headline-panel">
        <div className="headline-top">
          <div>
            <div className="eyebrow">
              {zh ? '赛前宏观情报摘要 · EXECUTIVE MATCH BRIEF' : 'PRE-MATCH MACRO INTELLIGENCE · EXECUTIVE BRIEF'}
            </div>
            <h2 className="match-title">
              <span style={{ color: ourTeam.accent }}>{ourTeam.name}</span>
              <span className="vs-chip">VS</span>
              <span style={{ color: oppTeam.accent }}>{oppTeam.name}</span>
            </h2>
            <p className="headline-copy">{brief.headline[lang]}</p>
          </div>
          <div className="headline-actions">
            <button className="btn-primary" onClick={onJumpToDraft}>
              <Swords size={15} /> {zh ? '进入全局 BP 模拟' : 'Launch Fearless Draft'}
            </button>
            <button className="btn-ghost" onClick={exportMarkdown}>
              <FileText size={14} /> {zh ? '导出 MD 报告' : 'Export MD'}
            </button>
            <button className="btn-ghost" onClick={exportJson}>
              <Download size={14} /> JSON
            </button>
          </div>
        </div>
        {exported && <div className="toast-inline">{exported}</div>}
      </div>

      {/* 6 Side-by-Side Macro KPI Cards */}
      <div className="kpi-grid">
        {kpis.map((k) => {
          const edge = k.oursVal >= k.oppVal;
          return (
            <div key={k.label} className="panel kpi-card">
              <div className="kpi-label">{k.label}</div>
              <div className="kpi-compare">
                <div>
                  <div className="kpi-team-tag" style={{ color: ourTeam.accent }}>{ourTeam.tag}</div>
                  <div className="kpi-val" style={{ color: edge ? '#4ADE80' : '#E2E8F0' }}>{k.ours}</div>
                </div>
                <div className="kpi-divider" />
                <div style={{ textAlign: 'right' }}>
                  <div className="kpi-team-tag" style={{ color: oppTeam.accent }}>{oppTeam.tag}</div>
                  <div className="kpi-val" style={{ color: !edge ? '#FB7185' : '#CBD5E1' }}>{k.opp}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main 2-Column War Room Brief */}
      <div className="brief-grid">
        {/* Left: Actionable Win Conditions + Target Ban Alerts */}
        <div className="view-stack">
          <div className="panel">
            <div className="panel-hdr">
              <Target size={16} color="#00AEEF" />
              <span>{zh ? `对阵 ${oppTeam.tag} 核心致胜条件` : `Actionable Win Conditions vs ${oppTeam.tag}`}</span>
            </div>
            <div className="win-list">
              {brief.winConditions.map((w, idx) => (
                <div key={idx} className="win-item">
                  <div className="win-num">0{idx + 1}</div>
                  <div>{w[lang]}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel">
            <div className="panel-hdr">
              <ShieldAlert size={16} color="#F43F5E" />
              <span>{zh ? `第一轮高危针对 Ban 建议（${oppTeam.tag} 绝活）` : `Priority Target Ban Alerts (${oppTeam.tag} Signatures)`}</span>
            </div>
            <div className="ban-alert-list">
              {brief.targetBans.map((b) => {
                const champ = CHAMP_BY_ID[b.champId];
                return (
                  <div key={b.champId + b.playerHandle} className="ban-alert-card">
                    <ChampAvatar champId={b.champId} size={48} borderColor="#F43F5E" />
                    <div style={{ flex: 1 }}>
                      <div className="ban-alert-top">
                        <strong>{zh ? champ?.zhName : champ?.name}</strong>
                        <span className="pill red">{b.role} · {b.playerHandle}</span>
                        <span className="pill gold">{b.wr}% WR ({b.games}G)</span>
                      </div>
                      <div className="muted-sm">{b.rationale[lang]}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Opponent Fearless Game 4-5 Vulnerability */}
          <div className="panel">
            <div className="panel-hdr">
              <AlertTriangle size={16} color="#FACC15" />
              <span>{zh ? `${oppTeam.tag} 全局 BP (BO5) 英雄池深度预警` : `${oppTeam.tag} Fearless Bo5 Pool Depth Audit`}</span>
            </div>
            <div className="depth-strip">
              {brief.oppDepth.map((d) => (
                <div key={d.player.id} className={`depth-row ${d.vulnerableInGame45 ? 'vuln' : ''}`}>
                  <span className="role-tag">{d.player.role}</span>
                  <span className="player-name">{d.player.handle}</span>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{
                        width: `${d.depthScore}%`,
                        background: d.vulnerableInGame45 ? '#F59E0B' : '#22C55E'
                      }}
                    />
                  </div>
                  <span className="mono-val">{d.depthScore}</span>
                  {d.vulnerableInGame45 && (
                    <span className="pill amber">{zh ? 'G4-5突破口' : 'G4-5 PINCH'}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Opponent Rift Tactical Map & Playstyle Identity */}
        <div className="view-stack">
          <div className="panel">
            <div className="panel-hdr" style={{ justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Crosshair size={16} color={oppTeam.accent} />
                <span>{zh ? `${oppTeam.tag} 峡谷前期动向热图` : `${oppTeam.tag} Early Rift Map Telemetry`}</span>
              </div>
              <div className="seg-tabs">
                {(['pathing', 'vision', 'objectives'] as MapLayer[]).map((m) => (
                  <button
                    key={m}
                    className={`seg-btn ${mapLayer === m ? 'active' : ''}`}
                    onClick={() => setMapLayer(m)}
                  >
                    {m === 'pathing' ? (zh ? '刷野/抓人' : 'Path') : m === 'vision' ? (zh ? '视野' : 'Vision') : zh ? '资源' : 'Obj'}
                  </button>
                ))}
              </div>
            </div>
            <RiftMapSvg team={oppTeam} layer={mapLayer} lang={lang} />
          </div>

          <div className="panel">
            <div className="panel-hdr">
              <span>{zh ? '双方战术风格画像' : 'Tactical Style Comparison'}</span>
            </div>
            <div className="style-block">
              <div className="style-tag" style={{ color: ourTeam.accent }}>{ourTeam.name} · {ourTeam.playstyle[lang]}</div>
              <p className="muted-sm">{ourTeam.identitySummary[lang]}</p>
            </div>
            <div className="style-block" style={{ marginTop: 10 }}>
              <div className="style-tag" style={{ color: oppTeam.accent }}>{oppTeam.name} · {oppTeam.playstyle[lang]}</div>
              <p className="muted-sm">{oppTeam.identitySummary[lang]}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
