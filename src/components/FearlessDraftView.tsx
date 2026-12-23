import { AlertTriangle, ArrowLeftRight, Bot, CheckCircle2, Flame, RotateCcw, Search, Sparkles, Undo2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CHAMP_BY_ID, CHAMPIONS, ROLES } from '../data/champions';
import {
  applyDraftAction,
  commitGameAndAdvance,
  computeDraftWinProb,
  computeRoleScarcity,
  createInitialDraftState,
  evaluateComp,
  getCurrentStep,
  getFearlessLockedSet,
  getUnavailableSet,
  recommendNextActions,
  undoDraftAction
} from '../engine/draftEngine';
import type { DraftFormat, DraftState, Lang, ProTeam, Role, Side } from '../types';
import { ChampAvatar } from './ChampAvatar';
import { CompRadarSvg } from './CompRadarSvg';

interface FearlessDraftViewProps {
  ourTeam: ProTeam;
  oppTeam: ProTeam;
  lang: Lang;
}

export function FearlessDraftView({ ourTeam, oppTeam, lang }: FearlessDraftViewProps) {
  const zh = lang === 'zh';
  const [ourSide, setOurSide] = useState<Side>('blue');
  const [state, setState] = useState<DraftState>(() => createInitialDraftState('hard_fearless', 5));
  const [roleFilter, setRoleFilter] = useState<Role | 'ALL'>('ALL');
  const [query, setQuery] = useState('');

  const blueTeam = ourSide === 'blue' ? ourTeam : oppTeam;
  const redTeam = ourSide === 'red' ? ourTeam : oppTeam;

  const step = getCurrentStep(state);
  const unavailable = useMemo(() => getUnavailableSet(state), [state]);
  const lockedGlobal = useMemo(() => getFearlessLockedSet(state, step?.side ?? 'blue'), [state, step]);
  const blueComp = useMemo(() => evaluateComp(state.bluePicks), [state.bluePicks]);
  const redComp = useMemo(() => evaluateComp(state.redPicks), [state.redPicks]);
  const winProb = useMemo(() => computeDraftWinProb(state, blueTeam, redTeam), [state, blueTeam, redTeam]);
  const recs = useMemo(() => recommendNextActions(state, blueTeam, redTeam, 5), [state, blueTeam, redTeam]);
  const scarcity = useMemo(() => computeRoleScarcity(state, step?.side ?? 'blue'), [state, step]);

  const blueScore = state.history.filter((h) => h.winner === 'blue').length;
  const redScore = state.history.filter((h) => h.winner === 'red').length;

  const filteredChamps = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHAMPIONS.filter((c) => {
      if (roleFilter !== 'ALL' && !c.roles.includes(roleFilter)) return false;
      if (q && !c.name.toLowerCase().includes(q) && !c.zhName.includes(q) && !c.id.includes(q)) return false;
      return true;
    });
  }, [roleFilter, query]);

  const handleSelect = (champId: string) => {
    if (!step || unavailable.has(champId)) return;
    setState((prev) => applyDraftAction(prev, champId));
  };

  const handleAiStep = () => {
    if (!step) return;
    const best = recommendNextActions(state, blueTeam, redTeam, 1)[0];
    if (best) setState((prev) => applyDraftAction(prev, best.champId));
  };

  const handleAutoSimGame = () => {
    let cur = state;
    while (getCurrentStep(cur)) {
      const best = recommendNextActions(cur, blueTeam, redTeam, 1)[0];
      if (!best) break;
      cur = applyDraftAction(cur, best.champId);
    }
    setState(cur);
  };

  const handleFormatChange = (fmt: DraftFormat) => {
    setState(createInitialDraftState(fmt, state.bestOf));
  };

  const handleBoChange = (bo: 3 | 5) => {
    setState(createInitialDraftState(state.format, bo));
  };

  const formatLabels: Record<DraftFormat, { en: string; zh: string }> = {
    hard_fearless: { en: 'Hard Fearless (Global)', zh: '全局 BP (双边锁定)' },
    soft_fearless: { en: 'Soft Fearless (Team)', zh: '软全局 BP (单边锁定)' },
    standard: { en: 'Standard Draft', zh: '传统标准 BP' }
  };

  return (
    <div className="view-stack">
      {/* Top Series Control Bar */}
      <div className="panel draft-toolbar">
        <div className="toolbar-group">
          <span className="pill cyan">
            BO{state.bestOf} · {zh ? `第 ${state.gameNumber} 局` : `GAME ${state.gameNumber}`}
          </span>
          <span className="series-score">
            <strong style={{ color: '#38BDF8' }}>{blueTeam.tag} {blueScore}</strong>
            <span> : </span>
            <strong style={{ color: '#FB7185' }}>{redScore} {redTeam.tag}</strong>
          </span>

          <div className="seg-tabs">
            {(['hard_fearless', 'soft_fearless', 'standard'] as DraftFormat[]).map((f) => (
              <button
                key={f}
                className={`seg-btn ${state.format === f ? 'active' : ''}`}
                onClick={() => handleFormatChange(f)}
              >
                {formatLabels[f][lang]}
              </button>
            ))}
          </div>

          <div className="seg-tabs">
            {([3, 5] as const).map((bo) => (
              <button key={bo} className={`seg-btn ${state.bestOf === bo ? 'active' : ''}`} onClick={() => handleBoChange(bo)}>
                Bo{bo}
              </button>
            ))}
          </div>
        </div>

        <div className="toolbar-group">
          <button className="btn-ghost" onClick={() => setOurSide((s) => (s === 'blue' ? 'red' : 'blue'))}>
            <ArrowLeftRight size={14} /> {zh ? '互换红蓝方' : 'Swap Sides'}
          </button>
          <button className="btn-ghost" onClick={() => setState((s) => undoDraftAction(s))} disabled={state.actionLog.length === 0}>
            <Undo2 size={14} /> {zh ? '撤销' : 'Undo'}
          </button>
          <button className="btn-ghost" onClick={handleAiStep} disabled={!step}>
            <Bot size={14} /> {zh ? 'AI 单步' : 'AI Step'}
          </button>
          <button className="btn-primary" onClick={handleAutoSimGame} disabled={!step}>
            <Sparkles size={14} /> {zh ? '模拟完本局' : 'Sim Draft'}
          </button>
          <button className="btn-ghost" onClick={() => setState(createInitialDraftState(state.format, state.bestOf))}>
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {/* Live Win Probability Bar + Active Turn Indicator */}
      <div className="panel prob-panel">
        <div className="prob-header">
          <span style={{ color: '#38BDF8', fontWeight: 700 }}>
            {blueTeam.name} ({zh ? '蓝方' : 'BLUE'}) · {winProb.bluePct}%
          </span>
          <span className={`turn-banner ${step ? step.side : 'done'}`}>
            {step
              ? `${step.side.toUpperCase()} ${step.phase} — ${step.action.toUpperCase()} #${step.slotIndex + 1} (${state.stepIndex + 1}/20)`
              : zh
                ? '本局 BP 已完成 — 记录胜负进入下一局全局锁定'
                : 'DRAFT COMPLETE — COMMIT GAME TO LOCK CHAMPIONS FOR NEXT GAME'}
          </span>
          <span style={{ color: '#FB7185', fontWeight: 700 }}>
            {winProb.redPct}% · {redTeam.name} ({zh ? '红方' : 'RED'})
          </span>
        </div>

        <div className="prob-bar">
          <div className="prob-fill-blue" style={{ width: `${winProb.bluePct}%` }} />
          <div className="prob-fill-red" style={{ width: `${winProb.redPct}%` }} />
        </div>

        <div className="prob-footer">
          <div className="factor-row">
            {winProb.factors.map((f, i) => (
              <span key={i} className="pill neutral">{f[lang]}</span>
            ))}
          </div>

          {!step && (
            <div className="commit-row">
              <button className="btn-blue" onClick={() => setState((s) => commitGameAndAdvance(s, 'blue'))}>
                <CheckCircle2 size={14} /> {zh ? `记录 ${blueTeam.tag} 胜 -> 进第 ${Math.min(state.bestOf, state.gameNumber + 1)} 局` : `Commit ${blueTeam.tag} Win -> Game ${Math.min(state.bestOf, state.gameNumber + 1)}`}
              </button>
              <button className="btn-red" onClick={() => setState((s) => commitGameAndAdvance(s, 'red'))}>
                <CheckCircle2 size={14} /> {zh ? `记录 ${redTeam.tag} 胜 -> 进第 ${Math.min(state.bestOf, state.gameNumber + 1)} 局` : `Commit ${redTeam.tag} Win -> Game ${Math.min(state.bestOf, state.gameNumber + 1)}`}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Role Scarcity & Fearless Lockout Graveyard Strip */}
      <div className="scarcity-strip">
        <div className="panel scarcity-card">
          <div className="scarcity-title">
            <Flame size={14} color="#F59E0B" />
            <span>{zh ? '全局 BP 各路 S 级英雄稀缺度' : 'FEARLESS ROLE SCARCITY (S+/S REMAINING)'}</span>
          </div>
          <div className="scarcity-pills">
            {scarcity.map((sc) => (
              <div key={sc.role} className={`sc-chip ${sc.severity}`}>
                <strong>{sc.role}</strong>
                <span>{sc.remainingHighTier}/{sc.totalHighTier}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel graveyard-card">
          <div className="scarcity-title">
            <span>
              {zh
                ? `全局锁定池（${lockedGlobal.size} 名英雄已禁用）`
                : `FEARLESS LOCKOUT GRAVEYARD (${lockedGlobal.size} LOCKED)`}
            </span>
          </div>
          {lockedGlobal.size === 0 ? (
            <div className="muted-xs">
              {zh
                ? '第 1 局尚无跨局锁定；完成并提交第 1 局后，双方 10 名英雄将自动全局锁死。'
                : 'No cross-game lockouts yet in Game 1. Complete & commit Game 1 to lock all 10 picked champions.'}
            </div>
          ) : (
            <div className="graveyard-icons">
              {Array.from(lockedGlobal).map((cid) => (
                <ChampAvatar key={cid} champId={cid} size={28} dimmed lockedBadge="LOCK" borderColor="#EF4444" />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main 3-Column Draft Board: Blue Side | Champion Pool + AI Coach | Red Side */}
      <div className="draft-board">
        {/* BLUE COLUMN */}
        <div className="panel side-col blue">
          <div className="side-hdr blue">
            <span>{blueTeam.tag} · {zh ? '蓝色方' : 'BLUE'}</span>
            <span className="mono-xs">AD {blueComp.adPct}% / AP {blueComp.apPct}%</span>
          </div>
          <div className="ban-row">
            {state.blueBans.map((cid, i) => {
              const active = step?.side === 'blue' && step.action === 'ban' && step.slotIndex === i;
              return (
                <div key={i} className={`ban-slot ${active ? 'active-blue' : ''}`}>
                  {cid ? <ChampAvatar champId={cid} size={36} dimmed lockedBadge="BAN" borderColor="#00AEEF" /> : <span>B{i + 1}</span>}
                </div>
              );
            })}
          </div>
          <div className="pick-list">
            {state.bluePicks.map((cid, i) => {
              const active = step?.side === 'blue' && step.action === 'pick' && step.slotIndex === i;
              const champ = cid ? CHAMP_BY_ID[cid] : null;
              return (
                <div key={i} className={`pick-slot ${active ? 'active-blue' : ''}`}>
                  {cid ? (
                    <>
                      <ChampAvatar champId={cid} size={42} borderColor="#00AEEF" />
                      <div className="pick-meta">
                        <strong>{zh ? champ?.zhName : champ?.name}</strong>
                        <span>{champ?.roles.join('/')} · {champ?.damageType}</span>
                      </div>
                    </>
                  ) : (
                    <span className="slot-placeholder">BLUE PICK {i + 1}</span>
                  )}
                </div>
              );
            })}
          </div>
          {blueComp.warnings.map((w, idx) => (
            <div key={idx} className="warn-chip">
              <AlertTriangle size={12} /> {w[lang]}
            </div>
          ))}
        </div>

        {/* CENTER: CHAMPION SELECTOR + AI RECOMMENDATIONS */}
        <div className="view-stack">
          {/* AI Coach Recommendations Panel */}
          <div className="panel ai-panel">
            <div className="panel-hdr" style={{ justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <Sparkles size={15} color="#C8AA6E" />
                <span>
                  {step
                    ? zh
                      ? `AI 教练推荐（${step.side === 'blue' ? blueTeam.tag : redTeam.tag} · ${step.action === 'ban' ? '针对禁用' : '最优选择'}）`
                      : `AI Coach Recommendations (${step.side === 'blue' ? blueTeam.tag : redTeam.tag} ${step.action.toUpperCase()})`
                    : zh
                      ? '本局 BP 复盘分析'
                      : 'Draft Summary'}
                </span>
              </div>
              <span className="muted-xs">{zh ? '点击直接锁下' : 'Click to lock'}</span>
            </div>

            {recs.length > 0 ? (
              <div className="rec-grid">
                {recs.map((r) => {
                  const champ = CHAMP_BY_ID[r.champId];
                  return (
                    <button key={r.champId} className="rec-card" onClick={() => handleSelect(r.champId)}>
                      <ChampAvatar champId={r.champId} size={40} borderColor={r.action === 'ban' ? '#F43F5E' : '#00AEEF'} />
                      <div className="rec-info">
                        <div className="rec-top">
                          <strong>{zh ? champ?.zhName : champ?.name}</strong>
                          <span className="pill green">+{r.winDelta}%</span>
                        </div>
                        <div className="rec-reason">{r.reasons[0]?.[lang]}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="muted-sm">
                {zh ? '全部 20 步 BP 已完成！点击上方按钮记录胜负并自动将 10 名英雄转入下一局全局锁定池。' : 'All 20 draft steps complete! Commit the game outcome above to advance Fearless series lockouts.'}
              </div>
            )}
          </div>

          {/* Searchable Role-Filtered Champion Grid */}
          <div className="panel pool-panel">
            <div className="pool-controls">
              <div className="seg-tabs">
                <button className={`seg-btn ${roleFilter === 'ALL' ? 'active' : ''}`} onClick={() => setRoleFilter('ALL')}>
                  ALL
                </button>
                {ROLES.map((r) => (
                  <button key={r} className={`seg-btn ${roleFilter === r ? 'active' : ''}`} onClick={() => setRoleFilter(r)}>
                    {r}
                  </button>
                ))}
              </div>
              <div className="search-box">
                <Search size={13} />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={zh ? '搜索英雄...' : 'Search champion...'}
                />
              </div>
            </div>

            <div className="champ-grid">
              {filteredChamps.map((c) => {
                const isLocked = lockedGlobal.has(c.id);
                const isUnavail = unavailable.has(c.id);
                return (
                  <button
                    key={c.id}
                    className={`champ-tile ${isUnavail ? 'disabled' : ''}`}
                    disabled={isUnavail || !step}
                    onClick={() => handleSelect(c.id)}
                  >
                    <ChampAvatar
                      champId={c.id}
                      size={44}
                      dimmed={isUnavail}
                      lockedBadge={isLocked ? 'FEAR' : isUnavail ? 'USED' : undefined}
                      borderColor={c.tier === 'S+' ? '#C8AA6E' : 'rgba(148,163,184,0.35)'}
                    />
                    <span className="champ-tile-name">{zh ? c.zhName : c.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RED COLUMN */}
        <div className="panel side-col red">
          <div className="side-hdr red">
            <span>{redTeam.tag} · {zh ? '红色方' : 'RED'}</span>
            <span className="mono-xs">AD {redComp.adPct}% / AP {redComp.apPct}%</span>
          </div>
          <div className="ban-row">
            {state.redBans.map((cid, i) => {
              const active = step?.side === 'red' && step.action === 'ban' && step.slotIndex === i;
              return (
                <div key={i} className={`ban-slot ${active ? 'active-red' : ''}`}>
                  {cid ? <ChampAvatar champId={cid} size={36} dimmed lockedBadge="BAN" borderColor="#F43F5E" /> : <span>R{i + 1}</span>}
                </div>
              );
            })}
          </div>
          <div className="pick-list">
            {state.redPicks.map((cid, i) => {
              const active = step?.side === 'red' && step.action === 'pick' && step.slotIndex === i;
              const champ = cid ? CHAMP_BY_ID[cid] : null;
              return (
                <div key={i} className={`pick-slot ${active ? 'active-red' : ''}`}>
                  {cid ? (
                    <>
                      <ChampAvatar champId={cid} size={42} borderColor="#F43F5E" />
                      <div className="pick-meta">
                        <strong>{zh ? champ?.zhName : champ?.name}</strong>
                        <span>{champ?.roles.join('/')} · {champ?.damageType}</span>
                      </div>
                    </>
                  ) : (
                    <span className="slot-placeholder">RED PICK {i + 1}</span>
                  )}
                </div>
              );
            })}
          </div>
          {redComp.warnings.map((w, idx) => (
            <div key={idx} className="warn-chip">
              <AlertTriangle size={12} /> {w[lang]}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Comp Identity Radar & Series History Log */}
      <div className="brief-grid">
        <div className="panel">
          <div className="panel-hdr">
            <span>{zh ? '实时阵容五维雷达对比' : 'Live 5-Axis Composition Identity Radar'}</span>
          </div>
          <CompRadarSvg blue={blueComp} red={redComp} blueTag={blueTeam.tag} redTag={redTeam.tag} lang={lang} />
        </div>

        <div className="panel">
          <div className="panel-hdr">
            <span>{zh ? '系列赛全局 BP 历史记录' : 'Fearless Series Game History'}</span>
          </div>
          {state.history.length === 0 ? (
            <div className="muted-sm">
              {zh
                ? '完成当前对局并点击「记录胜负」后，这里将保存每一小局双方阵容并自动触发下一局全局 BP 锁定。'
                : 'Complete the current draft and click Commit Win to log each game and cascade Fearless lockouts into Games 2–5.'}
            </div>
          ) : (
            <div className="history-list">
              {state.history.map((g) => (
                <div key={g.gameNumber} className="history-row">
                  <span className="pill gold">G{g.gameNumber}</span>
                  <div className="mini-picks">
                    <span className={`pill ${g.winner === 'blue' ? 'cyan' : 'neutral'}`}>{blueTeam.tag}</span>
                    {g.bluePicks.map((c) => <ChampAvatar key={c} champId={c} size={26} borderColor="#00AEEF" />)}
                  </div>
                  <span className="muted-xs">vs</span>
                  <div className="mini-picks">
                    <span className={`pill ${g.winner === 'red' ? 'red' : 'neutral'}`}>{redTeam.tag}</span>
                    {g.redPicks.map((c) => <ChampAvatar key={c} champId={c} size={26} borderColor="#F43F5E" />)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
