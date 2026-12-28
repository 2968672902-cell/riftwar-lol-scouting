import { Dices, Flame, RefreshCw, RotateCcw, Snowflake, Sparkles, Swords, Trophy, Zap } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CHAMP_BY_ID, CHAMPIONS } from '../data/champions';
import { AUGMENT_BY_ID, type AugmentTier } from '../data/hextechAram';
import {
  ARAM_STAGE_LEVELS,
  type AramPreset,
  type AramSessionState,
  computeAramBridgePower,
  createAramSession,
  rerollPlayerChampion,
  rerollSingleAugmentOffer,
  selectAramAugment,
  simulateBridgeClash,
  swapPlayerChampion
} from '../engine/aramEngine';
import type { Lang } from '../types';
import { ChampAvatar } from './ChampAvatar';

interface HextechAramViewProps {
  lang: Lang;
}

const TIER_META: Record<AugmentTier, { en: string; zh: string; color: string; bg: string }> = {
  prismatic: { en: 'PRISMATIC', zh: '棱彩阶', color: '#E879F9', bg: 'linear-gradient(135deg, rgba(168,85,247,0.28), rgba(56,189,248,0.24))' },
  gold: { en: 'GOLD', zh: '黄金阶', color: '#FACC15', bg: 'linear-gradient(135deg, rgba(234,179,8,0.24), rgba(180,83,9,0.2))' },
  silver: { en: 'SILVER', zh: '白银阶', color: '#CBD5E1', bg: 'linear-gradient(135deg, rgba(148,163,184,0.2), rgba(71,85,105,0.2))' }
};

function HowlingAbyssBridgeSvg({ state, lang }: { state: AramSessionState; lang: Lang }) {
  const zh = lang === 'zh';
  return (
    <svg
      viewBox="0 0 600 132"
      style={{
        width: '100%',
        height: 'auto',
        display: 'block',
        borderRadius: 10,
        border: '1px solid rgba(56, 189, 248, 0.35)',
        background: 'linear-gradient(135deg, #06182c 0%, #0b233d 50%, #1c1028 100%)'
      }}
    >
      <defs>
        <linearGradient id="abyssBridge" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0284C7" stopOpacity="0.34" />
          <stop offset="50%" stopColor="#1E3A5F" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#E11D48" stopOpacity="0.34" />
        </linearGradient>
      </defs>

      {/* Glacial Abyss Chasm Lines */}
      <path d="M 0 18 L 600 18 M 0 114 L 600 114" stroke="rgba(125,211,252,0.16)" strokeWidth="1" strokeDasharray="5 5" />

      {/* Main Single-Lane Howling Abyss Bridge Deck */}
      <rect x="24" y="28" width="552" height="76" rx="14" fill="url(#abyssBridge)" stroke="rgba(186,230,253,0.32)" strokeWidth="1.4" />

      {/* Bridge Brushes (Top & Center Bush Alcoves) */}
      <rect x="206" y="30" width="44" height="14" rx="5" fill="#14532D" opacity="0.85" stroke="#4ADE80" strokeWidth="0.7" />
      <rect x="350" y="30" width="44" height="14" rx="5" fill="#14532D" opacity="0.85" stroke="#4ADE80" strokeWidth="0.7" />
      <rect x="276" y="88" width="48" height="14" rx="5" fill="#14532D" opacity="0.85" stroke="#4ADE80" strokeWidth="0.7" />

      {/* Health Relics */}
      {[170, 260, 340, 430].map((rx) => (
        <g key={rx}>
          <circle cx={rx} cy="66" r="6" fill="rgba(74,222,128,0.22)" stroke="#4ADE80" strokeWidth="1" />
          <path d={`M ${rx - 2.6} 66 L ${rx + 2.6} 66 M ${rx} 63.4 L ${rx} 68.6`} stroke="#86EFAC" strokeWidth="1.2" />
        </g>
      ))}

      {/* Blue & Red Turrets + Nexus */}
      <circle cx="52" cy="66" r="11" fill="#00AEEF" opacity="0.85" />
      <circle cx="118" cy="66" r="7.5" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="1.2" />
      <circle cx="195" cy="66" r="7.5" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="1.2" />

      <circle cx="548" cy="66" r="11" fill="#E11D48" opacity="0.85" />
      <circle cx="482" cy="66" r="7.5" fill="#FB7185" stroke="#FFE4E6" strokeWidth="1.2" />
      <circle cx="405" cy="66" r="7.5" fill="#FB7185" stroke="#FFE4E6" strokeWidth="1.2" />

      {/* Snowball Engage Trajectory Arc */}
      <path d="M 244 66 Q 300 42 356 66" fill="none" stroke="#7CE8FF" strokeWidth="1.8" strokeDasharray="4 3" />
      <circle cx="300" cy="52" r="4.5" fill="#E0F7FF" />
      <text x="300" y="21" textAnchor="middle" fill="#BAE6FD" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        {zh ? '嚎哭深渊 · 单线海克斯大乱斗（雪球+闪现 / 无虚弱）' : 'HOWLING ABYSS · HEXTECH ARAM (SNOWBALL + FLASH · NO EXHAUST)'}
      </text>

      {/* Blue & Red Team Position Dots */}
      {state.blueTeam.map((cid, i) => (
        <g key={`b-${cid}`}>
          <circle cx={224 + (i % 2) * 18} cy={46 + i * 10} r={i === 0 ? 6.5 : 4.8} fill={i === 0 ? '#FACC15' : '#38BDF8'} stroke="#050B14" strokeWidth="1.2" />
        </g>
      ))}
      {state.redTeam.map((cid, i) => (
        <g key={`r-${cid}`}>
          <circle cx={376 - (i % 2) * 18} cy={46 + i * 10} r={i === 0 ? 6.5 : 4.8} fill={i === 0 ? '#F97316' : '#F43F5E'} stroke="#050B14" strokeWidth="1.2" />
        </g>
      ))}

      <text x="52" y="124" textAnchor="middle" fill="#7CE8FF" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        {zh ? '我方蓝水晶' : 'BLUE NEXUS'}
      </text>
      <text x="300" y="124" textAnchor="middle" fill="#86EFAC" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        {zh ? '海克斯符文节点：Lv1 / Lv7 / Lv11 / Lv15' : 'AUGMENT MILESTONES: LV 1 / 7 / 11 / 15'}
      </text>
      <text x="548" y="124" textAnchor="middle" fill="#FDA4AF" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        {zh ? '敌方红水晶' : 'RED NEXUS'}
      </text>
    </svg>
  );
}

export function HextechAramView({ lang }: HextechAramViewProps) {
  const zh = lang === 'zh';
  const [state, setState] = useState<AramSessionState>(() => createAramSession('standard'));
  const [showPicker, setShowPicker] = useState(false);

  const playerChamp = CHAMP_BY_ID[state.blueTeam[0]] ?? CHAMPIONS[0];
  const power = useMemo(() => computeAramBridgePower(state), [state]);
  const currentTier = state.stageIndex < 4 ? state.stageTiers[state.stageIndex] : null;

  const handlePreset = (p: AramPreset) => {
    setState(createAramSession(p));
    setShowPicker(false);
  };

  const handleSimulateClash = () => {
    setState((prev) => ({ ...prev, clashReport: simulateBridgeClash(prev) }));
  };

  return (
    <div className="view-stack">
      {/* Top Hextech ARAM Control Toolbar */}
      <div className="panel draft-toolbar aram-topbar">
        <div className="toolbar-group">
          <span className="pill cyan">
            <Snowflake size={12} /> {zh ? '海克斯大乱斗 · ARAM MAYHEM' : 'HEXTECH ARAM · HOWLING ABYSS'}
          </span>
          <div className="seg-tabs">
            {(
              [
                ['standard', 'Standard Mix', '标准海克斯局'],
                ['all_prismatic', 'All-Prismatic', '全棱彩爽局'],
                ['gold_rush', 'Gold Rush', '黄金棱彩局']
              ] as const
            ).map(([id, en, z]) => (
              <button
                key={id}
                className={`seg-btn ${state.preset === id ? 'active' : ''}`}
                onClick={() => handlePreset(id)}
              >
                {zh ? z : en}
              </button>
            ))}
          </div>
          <span className="pill neutral">
            {zh ? '召唤师技能：雪球 + 闪现（已移除虚弱）' : 'Spells: Mark/Dash + Flash (No Exhaust)'}
          </span>
        </div>

        <div className="toolbar-group">
          <button
            className="btn-ghost"
            onClick={() => setState((s) => rerollPlayerChampion(s))}
            disabled={state.rerollsLeft <= 0}
          >
            <Dices size={14} /> {zh ? `骰子换英雄 (${state.rerollsLeft})` : `Reroll Dice (${state.rerollsLeft})`}
          </button>
          <button className="btn-ghost" onClick={() => setShowPicker((v) => !v)}>
            {zh ? (showPicker ? '收起自选' : '自选测试英雄') : showPicker ? 'Hide Picker' : 'Pick Hero'}
          </button>
          <button className="btn-primary" onClick={handleSimulateClash}>
            <Swords size={14} /> {zh ? '推演单线 5v5 团战' : 'Simulate Bridge Clash'}
          </button>
          <button className="btn-ghost" onClick={() => setState(createAramSession(state.preset))}>
            <RotateCcw size={14} /> {zh ? '重开一局' : 'New Lobby'}
          </button>
        </div>
      </div>

      {/* Optional Manual Theorycraft Champion Selector */}
      {showPicker && (
        <div className="panel">
          <div className="panel-hdr">
            <span>{zh ? '选择任意英雄进行海克斯大乱斗符文搭配推演' : 'Pick Any Champion for Hextech Augment Theorycrafting'}</span>
          </div>
          <div className="champ-grid" style={{ maxHeight: 190 }}>
            {CHAMPIONS.map((c) => (
              <button
                key={c.id}
                className={`champ-tile ${state.blueTeam[0] === c.id ? 'active-tile' : ''}`}
                onClick={() => {
                  setState((s) => swapPlayerChampion(s, c.id, false));
                  setShowPicker(false);
                }}
              >
                <ChampAvatar champId={c.id} size={40} borderColor={state.blueTeam[0] === c.id ? '#FACC15' : undefined} />
                <span className="champ-tile-name">{zh ? c.zhName : c.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Howling Abyss 5v5 Bridge & Live Win Probability */}
      <div className="panel">
        <div className="prob-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ color: '#38BDF8', fontWeight: 700 }}>
              {zh ? '蓝色方（我方）' : 'BLUE TEAM'} · {power.blueWinProb}%
            </span>
            <div style={{ display: 'flex', gap: 5 }}>
              {state.blueTeam.map((cid, idx) => (
                <ChampAvatar
                  key={cid}
                  champId={cid}
                  size={idx === 0 ? 38 : 30}
                  borderColor={idx === 0 ? '#FACC15' : '#00AEEF'}
                />
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ display: 'flex', gap: 5 }}>
              {state.redTeam.map((cid, idx) => (
                <ChampAvatar
                  key={cid}
                  champId={cid}
                  size={idx === 0 ? 38 : 30}
                  borderColor={idx === 0 ? '#F97316' : '#F43F5E'}
                />
              ))}
            </div>
            <span style={{ color: '#FB7185', fontWeight: 700 }}>
              {power.redWinProb}% · {zh ? '红色方（敌方）' : 'RED TEAM'}
            </span>
          </div>
        </div>

        <div className="prob-bar" style={{ marginBottom: 10 }}>
          <div className="prob-fill-blue" style={{ width: `${power.blueWinProb}%` }} />
          <div className="prob-fill-red" style={{ width: `${power.redWinProb}%` }} />
        </div>

        <HowlingAbyssBridgeSvg state={state} lang={lang} />

        {/* Shared Team Reroll Bench */}
        <div className="bench-bar">
          <span className="mono-xs" style={{ color: '#C8AA6E' }}>
            {zh ? '公共备选英雄池（点击秒换）：' : 'SHARED TEAM BENCH (CLICK TO SWAP):'}
          </span>
          {state.bench.length === 0 ? (
            <span className="muted-xs">
              {zh ? '使用上方「骰子换英雄」后，换下的英雄会落入公共池随时可换回。' : 'Use Reroll Dice above to drop swapped heroes into the shared team bench.'}
            </span>
          ) : (
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {state.bench.map((cid) => {
                const c = CHAMP_BY_ID[cid];
                return (
                  <button
                    key={cid}
                    className="bench-chip"
                    onClick={() => setState((s) => swapPlayerChampion(s, cid, true))}
                  >
                    <ChampAvatar champId={cid} size={24} borderColor="#38BDF8" />
                    <span>{zh ? c?.zhName : c?.name}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Center Hextech Augment 3-of-N Draft Stage */}
      <div className="panel aram-draft-panel">
        <div className="panel-hdr" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ChampAvatar champId={playerChamp.id} size={42} borderColor="#FACC15" />
            <div>
              <div style={{ fontSize: 15, fontWeight: 800, color: '#F8FAFC' }}>
                {zh
                  ? `${playerChamp.zhName} · 海克斯符文三选一`
                  : `${playerChamp.name} · Hextech Augment Draft`}
              </div>
              <div className="muted-xs">
                {playerChamp.archetype[lang]} · {playerChamp.damageType} (AD {playerChamp.adRatio}% / AP {playerChamp.apRatio}%)
              </div>
            </div>
          </div>

          {/* 4-Stage Level Progress Pills */}
          <div className="stage-pills">
            {ARAM_STAGE_LEVELS.map((lvl, idx) => {
              const tMeta = TIER_META[state.stageTiers[idx]];
              const done = idx < state.stageIndex;
              const cur = idx === state.stageIndex;
              return (
                <div
                  key={lvl}
                  className={`stage-chip ${cur ? 'current' : done ? 'done' : ''}`}
                  style={{ borderColor: cur ? tMeta.color : undefined }}
                >
                  <span>Lv.{lvl}</span>
                  <strong style={{ color: tMeta.color }}>{zh ? tMeta.zh : tMeta.en}</strong>
                </div>
              );
            })}
          </div>
        </div>

        {state.pandoraLog && (
          <div className="pandora-banner">
            <Sparkles size={15} /> {state.pandoraLog[lang]}
          </div>
        )}

        {currentTier ? (
          <div className="hex-offer-grid">
            {state.currentOffers.map((offer, idx) => {
              const aug = AUGMENT_BY_ID[offer.augId];
              if (!aug) return null;
              const meta = TIER_META[aug.tier];
              return (
                <div
                  key={`${offer.augId}-${idx}`}
                  className={`hex-card ${aug.tier}`}
                  style={{ background: meta.bg, borderColor: meta.color }}
                >
                  <div className="hex-card-top">
                    <span className="pill" style={{ background: 'rgba(5,11,20,0.75)', color: meta.color, border: `1px solid ${meta.color}` }}>
                      {zh ? meta.zh : meta.en}
                    </span>
                    <div style={{ display: 'flex', gap: 5 }}>
                      <span className={`pill ${offer.fitGrade === 'S+' ? 'gold' : offer.fitGrade === 'S' ? 'green' : 'cyan'}`}>
                        {offer.fitGrade} · {offer.fitScore}%
                      </span>
                      <span className="pill green">+{offer.wrDelta}% WR</span>
                    </div>
                  </div>

                  <div className="hex-card-title">{aug.name[lang]}</div>
                  <p className="hex-card-desc">{aug.desc[lang]}</p>

                  <div className="hex-card-ai">
                    <Zap size={12} color="#FACC15" />
                    <span>{offer.rationale[lang]}</span>
                  </div>

                  <div className="hex-card-actions">
                    <button className="btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setState((s) => selectAramAugment(s, aug.id))}>
                      {zh ? '锁定此海克斯' : 'Lock Augment'}
                    </button>
                    <button
                      className="btn-ghost"
                      disabled={offer.rerolled}
                      onClick={() => setState((s) => rerollSingleAugmentOffer(s, idx))}
                      title={zh ? '单卡刷新 (每回合每槽限 1 次)' : 'Reroll this slot (1 per stage)'}
                    >
                      <RefreshCw size={13} /> {offer.rerolled ? (zh ? '已刷' : 'Used') : zh ? 'D牌' : 'Roll'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="complete-box">
            <Trophy size={20} color="#FACC15" />
            <div>
              <strong>{zh ? `${playerChamp.zhName} 四枚海克斯构筑已完全成型！` : `${playerChamp.name} 4-Augment Hextech Build Complete!`}</strong>
              <div className="muted-sm">
                {zh
                  ? '点击右上角「推演单线 5v5 团战」验证这套海克斯构筑在嚎哭深渊的实战伤害与胜率表现！'
                  : 'Click "Simulate Bridge Clash" above to test this 4-augment Hextech build in a full 5v5 Howling Abyss brawl!'}
              </div>
            </div>
            <button className="btn-primary" onClick={handleSimulateClash}>
              <Flame size={14} /> {zh ? '立即开团推演' : 'Run Clash Sim'}
            </button>
          </div>
        )}
      </div>

      {/* Bottom 2-Column: Drafted Hextech Build & Synergy Analytics | Live Clash Report */}
      <div className="brief-grid">
        <div className="panel">
          <div className="panel-hdr">
            <Sparkles size={15} color="#E879F9" />
            <span>{zh ? `已锁定海克斯构筑 (${state.pickedAugments.length}/4) 与推荐出装思路` : `Locked Hextech Build (${state.pickedAugments.length}/4) & Item Synergy`}</span>
          </div>

          {state.pickedAugments.length === 0 ? (
            <div className="muted-sm">
              {zh ? '在上方三选一锁定你的 Lv.1 开局海克斯强化，系统将实时计算战力增幅与最优大乱斗出装。' : 'Pick your Lv.1 opening Hextech Augment above to calculate live DPS/sustain power spikes and adaptive ARAM itemization.'}
            </div>
          ) : (
            <div className="view-stack" style={{ gap: 8 }}>
              {state.pickedAugments.map((id, i) => {
                const a = AUGMENT_BY_ID[id];
                if (!a) return null;
                const meta = TIER_META[a.tier];
                return (
                  <div key={`${id}-${i}`} className="picked-aug-row" style={{ borderLeft: `3px solid ${meta.color}` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
                      <strong style={{ color: meta.color }}>
                        Lv.{ARAM_STAGE_LEVELS[i]} · {a.name[lang]}
                      </strong>
                      <span className="pill neutral">{zh ? meta.zh : meta.en}</span>
                    </div>
                    <div className="muted-xs">{a.itemHint[lang]}</div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Live Bridge Power Gauges */}
          <div className="aram-stats-grid">
            <div className="aram-stat">
              <span>{zh ? '伤害倍率' : 'DPS INDEX'}</span>
              <strong style={{ color: '#38BDF8' }}>{power.blueDpsIndex}%</strong>
            </div>
            <div className="aram-stat">
              <span>{zh ? '技能急速' : 'HASTE'}</span>
              <strong style={{ color: '#E879F9' }}>{power.blueHaste} AH</strong>
            </div>
            <div className="aram-stat">
              <span>{zh ? 'Poke 消耗' : 'POKE'}</span>
              <strong style={{ color: '#FACC15' }}>{power.bluePoke}</strong>
            </div>
            <div className="aram-stat">
              <span>{zh ? '雪球强开' : 'ENGAGE'}</span>
              <strong style={{ color: '#FB7185' }}>{power.blueEngage}</strong>
            </div>
            <div className="aram-stat">
              <span>{zh ? '单线续航' : 'SUSTAIN'}</span>
              <strong style={{ color: '#4ADE80' }}>{power.blueSustain}</strong>
            </div>
          </div>

          {power.synergyNotes.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 10 }}>
              {power.synergyNotes.map((n, i) => (
                <div key={i} className="pill cyan" style={{ padding: '5px 8px', whiteSpace: 'normal', lineHeight: 1.35 }}>
                  {n[lang]}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Bridge Clash Simulation Play-by-Play */}
        <div className="panel">
          <div className="panel-hdr">
            <Swords size={15} color="#00AEEF" />
            <span>{zh ? '嚎哭深渊 5v5 桥头团战实时推演' : 'Howling Abyss 5v5 Bridge Clash Simulation'}</span>
          </div>

          {!state.clashReport ? (
            <div className="muted-sm">
              {zh
                ? '挑选 1–4 枚海克斯符文后，点击「推演单线 5v5 团战」即可模拟双方在嚎哭深渊的雪球开团、海克斯触发爆发与水晶推平战报。'
                : 'Select 1–4 Hextech Augments and click "Simulate Bridge Clash" to run a play-by-play Howling Abyss 5v5 teamfight readout.'}
            </div>
          ) : (
            <div className="view-stack" style={{ gap: 10 }}>
              <div className={`clash-banner ${state.clashReport.winner}`}>
                <ChampAvatar champId={state.clashReport.mvpChampId} size={42} borderColor="#FACC15" />
                <div>
                  <strong style={{ fontSize: 15 }}>
                    {state.clashReport.winner === 'blue'
                      ? zh
                        ? '蓝色方大获全胜 · 推平敌方水晶！'
                        : 'BLUE TEAM VICTORY — RED NEXUS DESTROYED!'
                      : zh
                        ? '红色方反打成功 · 建议刷新更高契合度海克斯！'
                        : 'RED TEAM COUNTER-PUSH — ADJUST AUGMENT SYNERGY!'}
                  </strong>
                  <div className="mono-xs" style={{ marginTop: 3 }}>
                    BLUE DMG: {state.clashReport.blueDamage.toLocaleString()} vs RED DMG: {state.clashReport.redDamage.toLocaleString()} · WIN PROB: {state.clashReport.blueWinProb}%
                  </div>
                </div>
              </div>

              <div className="win-list">
                {state.clashReport.events.map((ev, idx) => (
                  <div key={idx} className="win-item">
                    <div className="win-num">0{idx + 1}</div>
                    <div>{ev[lang]}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
