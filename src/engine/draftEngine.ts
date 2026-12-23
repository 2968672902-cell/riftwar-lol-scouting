import { CHAMP_BY_ID, CHAMPIONS, ROLES } from '../data/champions';
import type {
  BiText,
  CompProfile,
  DraftFormat,
  DraftRecommendation,
  DraftState,
  DraftStep,
  ProTeam,
  Role,
  RoleScarcity,
  Side
} from '../types';

/** Official 20-step LoL Pro Tournament Pick/Ban sequence (Ban 1 -> Pick 1 -> Ban 2 -> Pick 2). */
export const TOURNAMENT_DRAFT_STEPS: DraftStep[] = [
  // Ban Phase 1 (6 bans: B-R-B-R-B-R)
  { index: 0, phase: 'BAN 1', side: 'blue', action: 'ban', slotIndex: 0 },
  { index: 1, phase: 'BAN 1', side: 'red', action: 'ban', slotIndex: 0 },
  { index: 2, phase: 'BAN 1', side: 'blue', action: 'ban', slotIndex: 1 },
  { index: 3, phase: 'BAN 1', side: 'red', action: 'ban', slotIndex: 1 },
  { index: 4, phase: 'BAN 1', side: 'blue', action: 'ban', slotIndex: 2 },
  { index: 5, phase: 'BAN 1', side: 'red', action: 'ban', slotIndex: 2 },
  // Pick Phase 1 (6 picks: B1, R1-R2, B2-B3, R3)
  { index: 6, phase: 'PICK 1', side: 'blue', action: 'pick', slotIndex: 0 },
  { index: 7, phase: 'PICK 1', side: 'red', action: 'pick', slotIndex: 0 },
  { index: 8, phase: 'PICK 1', side: 'red', action: 'pick', slotIndex: 1 },
  { index: 9, phase: 'PICK 1', side: 'blue', action: 'pick', slotIndex: 1 },
  { index: 10, phase: 'PICK 1', side: 'blue', action: 'pick', slotIndex: 2 },
  { index: 11, phase: 'PICK 1', side: 'red', action: 'pick', slotIndex: 2 },
  // Ban Phase 2 (4 bans: R4-B4-R5-B5)
  { index: 12, phase: 'BAN 2', side: 'red', action: 'ban', slotIndex: 3 },
  { index: 13, phase: 'BAN 2', side: 'blue', action: 'ban', slotIndex: 3 },
  { index: 14, phase: 'BAN 2', side: 'red', action: 'ban', slotIndex: 4 },
  { index: 15, phase: 'BAN 2', side: 'blue', action: 'ban', slotIndex: 4 },
  // Pick Phase 2 (4 picks: R4, B4-B5, R5)
  { index: 16, phase: 'PICK 2', side: 'red', action: 'pick', slotIndex: 3 },
  { index: 17, phase: 'PICK 2', side: 'blue', action: 'pick', slotIndex: 3 },
  { index: 18, phase: 'PICK 2', side: 'blue', action: 'pick', slotIndex: 4 },
  { index: 19, phase: 'PICK 2', side: 'red', action: 'pick', slotIndex: 4 }
];

export function createInitialDraftState(format: DraftFormat = 'hard_fearless', bestOf: 3 | 5 = 5): DraftState {
  return {
    format,
    bestOf,
    gameNumber: 1,
    stepIndex: 0,
    blueBans: [null, null, null, null, null],
    redBans: [null, null, null, null, null],
    bluePicks: [null, null, null, null, null],
    redPicks: [null, null, null, null, null],
    history: [],
    actionLog: []
  };
}

export function getCurrentStep(state: DraftState): DraftStep | null {
  if (state.stepIndex >= TOURNAMENT_DRAFT_STEPS.length) return null;
  return TOURNAMENT_DRAFT_STEPS[state.stepIndex];
}

/**
 * Returns the set of champions locked out by Fearless Draft rules for the specified side:
 * - Hard Fearless (2025/2026 LoL Global Rules): EVERY champion picked by EITHER team in prior games is globally banned!
 * - Soft Fearless: Champions previously picked by the SAME side cannot be reused by that side.
 * - Standard: No cross-game lockouts.
 */
export function getFearlessLockedSet(state: DraftState, side: Side): Set<string> {
  const locked = new Set<string>();
  if (state.format === 'standard') return locked;
  for (const g of state.history) {
    if (state.format === 'hard_fearless') {
      g.bluePicks.forEach((c) => locked.add(c));
      g.redPicks.forEach((c) => locked.add(c));
    } else if (state.format === 'soft_fearless') {
      const sidePicks = side === 'blue' ? g.bluePicks : g.redPicks;
      sidePicks.forEach((c) => locked.add(c));
    }
  }
  return locked;
}

/** Returns all champions currently unavailable for the active turn (already picked/banned this game + Fearless lockouts). */
export function getUnavailableSet(state: DraftState, sideForCheck?: Side): Set<string> {
  const step = getCurrentStep(state);
  const side = sideForCheck ?? step?.side ?? 'blue';
  const unavail = new Set<string>();

  for (const c of [...state.blueBans, ...state.redBans, ...state.bluePicks, ...state.redPicks]) {
    if (c) unavail.add(c);
  }
  // In Hard Fearless, globally locked champions cannot be picked or banned in subsequent games
  // In Soft Fearless, a team cannot pick its own previously played champions (though bans still apply to enemy pool)
  if (state.format === 'hard_fearless') {
    for (const c of getFearlessLockedSet(state, side)) unavail.add(c);
  } else if (state.format === 'soft_fearless' && step?.action === 'pick') {
    for (const c of getFearlessLockedSet(state, side)) unavail.add(c);
  }
  return unavail;
}

export function applyDraftAction(state: DraftState, champId: string): DraftState {
  const step = getCurrentStep(state);
  if (!step || !CHAMP_BY_ID[champId]) return state;
  if (getUnavailableSet(state, step.side).has(champId)) return state;

  const next: DraftState = {
    ...state,
    stepIndex: state.stepIndex + 1,
    blueBans: [...state.blueBans],
    redBans: [...state.redBans],
    bluePicks: [...state.bluePicks],
    redPicks: [...state.redPicks],
    actionLog: [...state.actionLog, { step, champId }]
  };

  if (step.action === 'ban') {
    if (step.side === 'blue') next.blueBans[step.slotIndex] = champId;
    else next.redBans[step.slotIndex] = champId;
  } else {
    if (step.side === 'blue') next.bluePicks[step.slotIndex] = champId;
    else next.redPicks[step.slotIndex] = champId;
  }

  return next;
}

export function undoDraftAction(state: DraftState): DraftState {
  if (state.actionLog.length === 0) return state;
  const last = state.actionLog[state.actionLog.length - 1];
  const next: DraftState = {
    ...state,
    stepIndex: Math.max(0, state.stepIndex - 1),
    blueBans: [...state.blueBans],
    redBans: [...state.redBans],
    bluePicks: [...state.bluePicks],
    redPicks: [...state.redPicks],
    actionLog: state.actionLog.slice(0, -1)
  };
  if (last.step.action === 'ban') {
    if (last.step.side === 'blue') next.blueBans[last.step.slotIndex] = null;
    else next.redBans[last.step.slotIndex] = null;
  } else {
    if (last.step.side === 'blue') next.bluePicks[last.step.slotIndex] = null;
    else next.redPicks[last.step.slotIndex] = null;
  }
  return next;
}

export function commitGameAndAdvance(state: DraftState, winner: Side): DraftState {
  const bluePicks = state.bluePicks.filter((c): c is string => Boolean(c));
  const redPicks = state.redPicks.filter((c): c is string => Boolean(c));
  if (bluePicks.length < 5 || redPicks.length < 5) return state;

  const entry = {
    gameNumber: state.gameNumber,
    winner,
    bluePicks,
    redPicks,
    blueBans: state.blueBans.filter((c): c is string => Boolean(c)),
    redBans: state.redBans.filter((c): c is string => Boolean(c))
  };

  const nextGame = Math.min(state.bestOf, state.gameNumber + 1);
  return {
    ...state,
    gameNumber: nextGame,
    stepIndex: 0,
    blueBans: [null, null, null, null, null],
    redBans: [null, null, null, null, null],
    bluePicks: [null, null, null, null, null],
    redPicks: [null, null, null, null, null],
    history: [...state.history, entry],
    actionLog: []
  };
}

/** Greedy bipartite-like role assignment for a team's picked champions (supports Flex picks cleanly). */
export function assignRolesForPicks(pickIds: string[]): { covered: Role[]; missing: Role[]; assignments: Record<string, Role> } {
  const assignments: Record<string, Role> = {};
  const usedRoles = new Set<Role>();
  // Assign single-role champs first, then flex champs
  const sorted = [...pickIds].sort((a, b) => (CHAMP_BY_ID[a]?.roles.length ?? 1) - (CHAMP_BY_ID[b]?.roles.length ?? 1));

  for (const id of sorted) {
    const c = CHAMP_BY_ID[id];
    if (!c) continue;
    const open = c.roles.find((r) => !usedRoles.has(r));
    if (open) {
      assignments[id] = open;
      usedRoles.add(open);
    } else {
      assignments[id] = c.roles[0];
    }
  }
  const covered = ROLES.filter((r) => usedRoles.has(r));
  const missing = ROLES.filter((r) => !usedRoles.has(r));
  return { covered, missing, assignments };
}

export function evaluateComp(pickIdsRaw: (string | null)[]): CompProfile {
  const picks = pickIdsRaw.filter((c): c is string => c !== null && Boolean(CHAMP_BY_ID[c]));
  const { covered, missing } = assignRolesForPicks(picks);
  if (picks.length === 0) {
    return {
      engage: 0,
      pick: 0,
      poke: 0,
      scaling: 0,
      teamfight: 0,
      adPct: 50,
      apPct: 50,
      coveredRoles: [],
      missingRoles: [...ROLES],
      flexCount: 0,
      warnings: []
    };
  }

  let engage = 0;
  let pick = 0;
  let poke = 0;
  let scaling = 0;
  let teamfight = 0;
  let adSum = 0;
  let apSum = 0;
  let flexCount = 0;

  for (const id of picks) {
    const c = CHAMP_BY_ID[id];
    engage += c.scores.engage;
    pick += c.scores.pick;
    poke += c.scores.poke;
    scaling += c.scores.scaling;
    teamfight += c.scores.teamfight;
    adSum += c.adRatio;
    apSum += c.apRatio;
    if (c.roles.length > 1) flexCount += 1;
  }

  const n = picks.length;
  const totalDmg = Math.max(1, adSum + apSum);
  const adPct = Math.round((adSum / totalDmg) * 100);
  const apPct = 100 - adPct;

  const warnings: BiText[] = [];
  if (n >= 3 && adPct >= 74) {
    warnings.push({
      en: `Heavy AD (${adPct}%) — vulnerable to Steelcaps & Frozen Heart armor stacking.`,
      zh: `全物理偏重（AD ${adPct}%）——极易被对手护甲装克制，建议补 AP 核。`
    });
  }
  if (n >= 3 && apPct >= 74) {
    warnings.push({
      en: `Heavy AP (${apPct}%) — vulnerable to Kaenic Rookern & Force of Nature MR stacking.`,
      zh: `全法伤偏重（AP ${apPct}%）——易被自然之力/败魔针对。`
    });
  }
  if (n >= 4 && engage / n < 5.2) {
    warnings.push({
      en: 'Low Hard-Engage — lacks reliable primary initiation for Baron/Drake flips.',
      zh: '缺乏硬开团手段——龙团难以主动先手开团。'
    });
  }
  if (n >= 4 && scaling / n < 6.0) {
    warnings.push({
      en: 'Early-Clock Comp — must secure 6 Grubs & close before 28 minutes.',
      zh: '前期时钟阵容——必须拿下六巢虫并在 28 分钟前终结比赛。'
    });
  }

  return {
    engage: Number((engage / n).toFixed(1)),
    pick: Number((pick / n).toFixed(1)),
    poke: Number((poke / n).toFixed(1)),
    scaling: Number((scaling / n).toFixed(1)),
    teamfight: Number((teamfight / n).toFixed(1)),
    adPct,
    apPct,
    coveredRoles: covered,
    missingRoles: missing,
    flexCount,
    warnings
  };
}

function getTeamComfortScore(team: ProTeam, champId: string): { bonus: number; playerHandle: string | null; wr: number; games: number } {
  for (const player of team.roster) {
    const entry = player.pool.find((p) => p.champId === champId);
    if (entry) {
      const comfortMult = entry.comfort === 'signature' ? 1.45 : entry.comfort === 'pocket' ? 1.2 : 1.0;
      const bonus = ((entry.winRate - 50) * 0.14 + Math.min(entry.games, 12) * 0.25) * comfortMult;
      return { bonus, playerHandle: player.handle, wr: entry.winRate, games: entry.games };
    }
  }
  return { bonus: 0, playerHandle: null, wr: 50, games: 0 };
}

/** Computes real-time Blue vs Red Draft Win Probability (%) factoring side macro, player comfort, counters, synergy & damage split. */
export function computeDraftWinProb(
  state: DraftState,
  blueTeam: ProTeam,
  redTeam: ProTeam
): { bluePct: number; redPct: number; factors: BiText[] } {
  // Base macro side prior
  let delta = (blueTeam.macro.blueWr - redTeam.macro.redWr) * 0.22;
  const factors: BiText[] = [];

  const bPicks = state.bluePicks.filter((c): c is string => Boolean(c));
  const rPicks = state.redPicks.filter((c): c is string => Boolean(c));

  let blueComfort = 0;
  let redComfort = 0;
  let counterScore = 0;
  let synergyScore = 0;

  for (const bp of bPicks) {
    const c = CHAMP_BY_ID[bp];
    if (!c) continue;
    blueComfort += getTeamComfortScore(blueTeam, bp).bonus;
    delta += (c.proWinRate - 52) * 0.35;
    for (const rp of rPicks) {
      if (c.counters.includes(rp)) counterScore += 2.2;
    }
    for (const mate of bPicks) {
      if (mate !== bp && c.synergies.includes(mate)) synergyScore += 1.4;
    }
  }

  for (const rp of rPicks) {
    const c = CHAMP_BY_ID[rp];
    if (!c) continue;
    redComfort += getTeamComfortScore(redTeam, rp).bonus;
    delta -= (c.proWinRate - 52) * 0.35;
    for (const bp of bPicks) {
      if (c.counters.includes(bp)) counterScore -= 2.2;
    }
    for (const mate of rPicks) {
      if (mate !== rp && c.synergies.includes(mate)) synergyScore -= 1.4;
    }
  }

  const blueComp = evaluateComp(state.bluePicks);
  const redComp = evaluateComp(state.redPicks);

  // Damage balance penalty
  if (bPicks.length >= 3 && (blueComp.adPct >= 78 || blueComp.apPct >= 78)) delta -= 3.2;
  if (rPicks.length >= 3 && (redComp.adPct >= 78 || redComp.apPct >= 78)) delta += 3.2;

  delta += (blueComfort - redComfort) * 0.65 + counterScore + synergyScore;

  if (Math.abs(blueComfort - redComfort) >= 2.2) {
    factors.push(
      blueComfort > redComfort
        ? { en: `${blueTeam.tag} holds higher signature champion comfort.`, zh: `${blueTeam.tag} 拿到更多选手招牌绝活英雄。` }
        : { en: `${redTeam.tag} holds higher signature champion comfort.`, zh: `${redTeam.tag} 拿到更多选手招牌绝活英雄。` }
    );
  }
  if (Math.abs(counterScore) >= 2.0) {
    factors.push(
      counterScore > 0
        ? { en: `${blueTeam.tag} owns favorable lane/kit counter matchups.`, zh: `${blueTeam.tag} 拥有显著对位康特优势。` }
        : { en: `${redTeam.tag} owns favorable lane/kit counter matchups.`, zh: `${redTeam.tag} 拥有显著对位康特优势。` }
    );
  }
  if (Math.abs(synergyScore) >= 2.0) {
    factors.push(
      synergyScore > 0
        ? { en: `${blueTeam.tag} combo synergy spikes mid-game teamfights.`, zh: `${blueTeam.tag} 英雄技能联动与中期团战体系更完整。` }
        : { en: `${redTeam.tag} combo synergy spikes mid-game teamfights.`, zh: `${redTeam.tag} 英雄技能联动与中期团战体系更完整。` }
    );
  }

  const bluePct = Math.max(22, Math.min(78, Math.round(50 + delta)));
  return { bluePct, redPct: 100 - bluePct, factors };
}

/** Tracks remaining S+/S meta champions per role across a Fearless Bo5 so coaches spot role pinches early! */
export function computeRoleScarcity(state: DraftState, side: Side): RoleScarcity[] {
  const unavailable = getUnavailableSet(state, side);
  return ROLES.map((role) => {
    const highTier = CHAMPIONS.filter((c) => c.roles.includes(role) && (c.tier === 'S+' || c.tier === 'S'));
    const remaining = highTier.filter((c) => !unavailable.has(c.id));
    const lockedCount = highTier.length - remaining.length;
    const severity: RoleScarcity['severity'] =
      remaining.length <= 2 ? 'critical' : remaining.length <= 4 ? 'tight' : 'ok';
    return {
      role,
      remainingHighTier: remaining.length,
      totalHighTier: highTier.length,
      lockedCount,
      severity
    };
  });
}

/**
 * AI Coach Pick & Target Ban Recommender:
 * Evaluates every available champion for the current turn, factoring opponent signature pools,
 * Fearless role scarcity, counter matchups, teamfight synergy, and AD/AP balance!
 */
export function recommendNextActions(
  state: DraftState,
  blueTeam: ProTeam,
  redTeam: ProTeam,
  topN = 6
): DraftRecommendation[] {
  const step = getCurrentStep(state);
  if (!step) return [];

  const activeTeam = step.side === 'blue' ? blueTeam : redTeam;
  const enemyTeam = step.side === 'blue' ? redTeam : blueTeam;
  const activePicks = (step.side === 'blue' ? state.bluePicks : state.redPicks).filter((c): c is string => Boolean(c));
  const enemyPicks = (step.side === 'blue' ? state.redPicks : state.bluePicks).filter((c): c is string => Boolean(c));
  const unavailable = getUnavailableSet(state, step.side);
  const activeComp = evaluateComp(activePicks);
  const enemyComp = evaluateComp(enemyPicks);
  const scarcity = computeRoleScarcity(state, step.side);

  const scored: DraftRecommendation[] = [];

  for (const c of CHAMPIONS) {
    if (unavailable.has(c.id)) continue;

    let score = (c.tier === 'S+' ? 32 : c.tier === 'S' ? 24 : 16) + c.proPresence * 0.25 + (c.proWinRate - 50) * 1.4;
    const reasons: BiText[] = [];
    let targetRole: Role = c.roles[0];

    if (step.action === 'ban') {
      // Prioritize banning enemy team's signature picks for roles they HAVEN'T picked yet!
      const enemyMissing = enemyComp.missingRoles;
      const openRole = c.roles.find((r) => enemyMissing.includes(r));
      if (!openRole) {
        score -= 40; // Enemy already drafted this role!
      } else {
        targetRole = openRole;
        const comfort = getTeamComfortScore(enemyTeam, c.id);
        if (comfort.playerHandle) {
          score += comfort.bonus * 5.2 + 12;
          reasons.push({
            en: `Pinches ${comfort.playerHandle}'s ${comfort.wr}% WR (${comfort.games}G) signature ${c.name}.`,
            zh: `精准按掉 ${comfort.playerHandle} 胜率 ${comfort.wr}%（${comfort.games}场）的招牌 ${c.zhName}。`
          });
        }
        // Check if this champ counters our existing picks
        const counteredAllies = activePicks.filter((ap) => c.counters.includes(ap));
        if (counteredAllies.length > 0) {
          score += counteredAllies.length * 14;
          const allyNames = counteredAllies.map((id) => CHAMP_BY_ID[id]?.name ?? id).join('/');
          reasons.push({
            en: `Protects our ${allyNames} from direct lane/kit counter.`,
            zh: `保护我方 ${allyNames} 免受直接对位康特。`
          });
        }
        // Ban Phase 2 role squeeze bonus in Fearless
        const roleSc = scarcity.find((s) => s.role === openRole);
        if (roleSc && roleSc.severity !== 'ok') {
          score += 11;
          reasons.push({
            en: `Fearless Squeeze: leaves only ${roleSc.remainingHighTier - 1} high-tier ${openRole} picks open.`,
            zh: `全局 BP 压迫：禁掉后该位置仅剩 ${Math.max(0, roleSc.remainingHighTier - 1)} 个 S 级英雄。`
          });
        }
      }
      if (reasons.length === 0) {
        reasons.push({
          en: `High ${c.proPresence}% pro presence (${c.tier} meta priority).`,
          zh: `职业赛场 ${c.proPresence}% 高 BP 率（${c.tier} 版本必争）。`
        });
      }
    } else {
      // PICK logic: enforce missing roles first
      const openRole = c.roles.find((r) => activeComp.missingRoles.includes(r));
      if (!openRole) {
        score -= 65; // Don't double-draft an already filled role
      } else {
        targetRole = openRole;
        const comfort = getTeamComfortScore(activeTeam, c.id);
        if (comfort.playerHandle) {
          score += comfort.bonus * 4.8 + 10;
          reasons.push({
            en: `${comfort.playerHandle} comfort (${comfort.wr}% WR over ${comfort.games}G).`,
            zh: `${comfort.playerHandle} 高熟练度英雄（${comfort.games}场 ${comfort.wr}% 胜率）。`
          });
        }

        // Synergy with our existing picks
        const synMates = activePicks.filter((ap) => c.synergies.includes(ap) || CHAMP_BY_ID[ap]?.synergies.includes(c.id));
        if (synMates.length > 0) {
          score += synMates.length * 13;
          const mateNames = synMates.map((id) => CHAMP_BY_ID[id]?.name ?? id).join(' + ');
          reasons.push({
            en: `Strong combo synergy with ${mateNames}.`,
            zh: `与 ${mateNames} 形成强力团战技能联动。`
          });
        }

        // Counter against enemy picks
        const counteredFoes = enemyPicks.filter((ep) => c.counters.includes(ep));
        if (counteredFoes.length > 0) {
          score += counteredFoes.length * 14;
          const foeNames = counteredFoes.map((id) => CHAMP_BY_ID[id]?.name ?? id).join('/');
          reasons.push({
            en: `Direct counter-pick into enemy ${foeNames}.`,
            zh: `强势康特敌方已选的 ${foeNames}。`
          });
        }

        // Fix AD/AP imbalance!
        if (activePicks.length >= 2 && activeComp.adPct >= 72 && c.damageType === 'AP') {
          score += 14;
          reasons.push({
            en: 'Balances heavy-AD draft with crucial AP magic damage.',
            zh: '完美补足团队 AP 法伤，避免对手纯护甲装针对。'
          });
        } else if (activePicks.length >= 2 && activeComp.apPct >= 72 && c.damageType === 'AD') {
          score += 14;
          reasons.push({
            en: 'Balances heavy-AP draft with crucial AD physical threat.',
            zh: '有效补足团队物理输出，打散魔抗装收益。'
          });
        }

        // Early pick flex value (Pick Phase 1)
        if (step.phase === 'PICK 1' && c.roles.length > 1) {
          score += 9;
          reasons.push({
            en: `Dual-role Flex (${c.roles.join('/')}) conceals lane assignment.`,
            zh: `${c.roles.join('/')} 双路摇摆位，隐藏分路博弈空间。`
          });
        }

        // Fearless scarcity protection
        const roleSc = scarcity.find((s) => s.role === openRole);
        if (roleSc && roleSc.severity !== 'ok') {
          score += 8;
          reasons.push({
            en: `Secures scarce ${openRole} tier-1 pick before Fearless lockout.`,
            zh: `抢占全局 BP 稀缺的 ${openRole} 顶级英雄。`
          });
        }
      }

      if (reasons.length === 0) {
        reasons.push({
          en: `${c.tier}-tier ${openRole ?? c.roles[0]} anchor (${c.proWinRate}% pro WR).`,
          zh: `${c.tier} 级稳健 ${openRole ?? c.roles[0]} 选择（职业胜率 ${c.proWinRate}%）。`
        });
      }
    }

    const winDelta = Number(Math.max(0.4, Math.min(6.8, (score - 34) * 0.085)).toFixed(1));
    scored.push({
      champId: c.id,
      score: Math.round(score),
      action: step.action,
      targetRole,
      winDelta,
      reasons: reasons.slice(0, 2)
    });
  }

  return scored.sort((a, b) => b.score - a.score).slice(0, topN);
}
