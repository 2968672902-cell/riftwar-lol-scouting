import { CHAMP_BY_ID, CHAMPIONS } from '../data/champions';
import { AUGMENT_BY_ID, type AugmentTier, HEXTECH_AUGMENTS, type HextechAugment } from '../data/hextechAram';
import type { BiText, Champion } from '../types';

export type AramPreset = 'standard' | 'all_prismatic' | 'gold_rush';

export interface AramAugmentOffer {
  augId: string;
  rerolled: boolean;
  fitScore: number; // 0..100
  fitGrade: 'S+' | 'S' | 'A' | 'B';
  wrDelta: number;
  rationale: BiText;
}

export interface AramClashReport {
  winner: 'blue' | 'red';
  blueWinProb: number;
  blueDamage: number;
  redDamage: number;
  mvpChampId: string;
  events: BiText[];
}

export interface AramSessionState {
  preset: AramPreset;
  blueTeam: string[]; // 5 champ IDs (index 0 = player's active champion)
  redTeam: string[]; // 5 enemy champ IDs
  bench: string[]; // reroll pool bench
  rerollsLeft: number; // Howling Abyss dice rerolls (starts at 2)
  stageIndex: number; // 0..4 (0=Lv1, 1=Lv7, 2=Lv11, 3=Lv15, 4=Build Complete)
  stageTiers: AugmentTier[];
  currentOffers: AramAugmentOffer[];
  pickedAugments: string[];
  enemyAugments: string[]; // AI enemy carry's simulated augments
  pandoraLog: BiText | null;
  clashReport: AramClashReport | null;
}

export const ARAM_STAGE_LEVELS = [1, 7, 11, 15];

function pickRandomDistinct<T>(arr: T[], count: number, exclude: Set<T>): T[] {
  const pool = arr.filter((x) => !exclude.has(x));
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

function rollStageTiers(preset: AramPreset): AugmentTier[] {
  if (preset === 'all_prismatic') return ['prismatic', 'prismatic', 'prismatic', 'prismatic'];
  if (preset === 'gold_rush') return ['gold', 'gold', 'prismatic', 'gold'];
  // Standard LoL Hextech ARAM distribution: escalating mix with guaranteed Gold + Prismatic climax
  const roll: AugmentTier[] = [
    Math.random() < 0.35 ? 'gold' : 'silver',
    Math.random() < 0.35 ? 'prismatic' : 'gold',
    Math.random() < 0.55 ? 'gold' : 'silver',
    Math.random() < 0.72 ? 'prismatic' : 'gold'
  ];
  if (!roll.includes('prismatic')) roll[3] = 'prismatic';
  return roll;
}

/** Evaluates how well a specific Hextech Augment fits a champion in Howling Abyss 5v5. */
export function evaluateAugmentFit(
  champ: Champion,
  aug: HextechAugment,
  ownedIds: string[],
  enemyTeamIds: string[]
): { fitScore: number; fitGrade: 'S+' | 'S' | 'A' | 'B'; wrDelta: number; rationale: BiText } {
  let score = 62 + aug.baseWrDelta * 2.5;
  const reasonsEn: string[] = [];
  const reasonsZh: string[] = [];

  if (aug.preferredDamage?.includes(champ.damageType)) {
    score += 14;
    reasonsEn.push(`Matches ${champ.name}'s ${champ.damageType} damage profile`);
    reasonsZh.push(`完美契合 ${champ.zhName} 的 ${champ.damageType} 输出模型`);
  } else if (aug.preferredDamage && !aug.preferredDamage.includes(champ.damageType)) {
    score -= 18;
  }

  if (aug.preferredRoles?.some((r) => champ.roles.includes(r))) {
    score += 12;
  }

  // Enemy comp reactive checks!
  const enemyTanks = enemyTeamIds.filter((id) => {
    const e = CHAMP_BY_ID[id];
    return e && (e.scores.engage >= 8 || e.roles.includes('TOP') || e.roles.includes('SUP'));
  }).length;

  if (aug.id === 'giant_slayer' && enemyTanks >= 2) {
    score += 14;
    reasonsEn.push(`Shreds ${enemyTanks} enemy frontline bruisers/tanks`);
    reasonsZh.push(`敌方有 ${enemyTanks} 名高血量前排，巨人杀手收益拉满`);
  }
  if (aug.id === 'celestial_veil' && enemyTeamIds.some((id) => (CHAMP_BY_ID[id]?.scores.engage ?? 0) >= 9)) {
    score += 11;
    reasonsEn.push('Blocks enemy Snowball/hard-engage initiation');
    reasonsZh.push('有效格挡敌方雪球强开与先手硬控');
  }
  if ((aug.id === 'jeweled_gauntlet' || aug.id === 'eureka') && champ.apRatio >= 75) {
    score += 12;
    reasonsEn.push(`Core AP ceiling breaker for ${champ.name}`);
    reasonsZh.push(`${champ.zhName} 法核上限质变级核心棱彩`);
  }
  if ((aug.id === 'dual_wield' || aug.id === 'tap_dancer') && champ.roles.includes('ADC')) {
    score += 14;
    reasonsEn.push(`S+ hypercarry DPS multiplier on ${champ.name}`);
    reasonsZh.push(`${champ.zhName} 站桩走 A 质变神技，团战输出翻倍`);
  }
  if (aug.id === 'apex_inventor' && (champ.roles.includes('TOP') || champ.roles.includes('SUP') || champ.roles.includes('JGL'))) {
    score += 13;
    reasonsEn.push('75% item CDR supercharges Heartsteel + Unending Despair');
    reasonsZh.push('装备冷却缩减 75%，心之钢与无尽绝望高频触发');
  }
  if (aug.id === 'pandora_box') {
    const nonPris = ownedIds.filter((id) => AUGMENT_BY_ID[id]?.tier !== 'prismatic').length;
    if (nonPris >= 2) {
      score += 16;
      reasonsEn.push(`Upgrades ${nonPris} lower-tier augments into Prismatics!`);
      reasonsZh.push(`瞬间将已有 ${nonPris} 个低阶符文全部升级为棱彩阶！`);
    } else {
      reasonsEn.push('High-variance Prismatic reroll gamble');
      reasonsZh.push('高波动全棱彩蜕变，后期逆天改命');
    }
  }

  // Synergy with already picked augments
  if (ownedIds.includes('eureka') && aug.tags.includes('ap')) score += 8;
  if (ownedIds.includes('dual_wield') && aug.tags.includes('onhit')) score += 9;
  if (ownedIds.includes('goliath') && aug.tags.includes('tank')) score += 8;

  const fitScore = Math.max(42, Math.min(99, Math.round(score)));
  const fitGrade: 'S+' | 'S' | 'A' | 'B' = fitScore >= 90 ? 'S+' : fitScore >= 80 ? 'S' : fitScore >= 68 ? 'A' : 'B';
  const wrDelta = Number((aug.baseWrDelta * (0.7 + (fitScore / 100) * 0.65)).toFixed(1));

  const rationale: BiText =
    reasonsEn.length > 0
      ? { en: reasonsEn[0], zh: reasonsZh[0] }
      : { en: aug.itemHint.en, zh: aug.itemHint.zh };

  return { fitScore, fitGrade, wrDelta, rationale };
}

export function rollAugmentOffers(
  tier: AugmentTier,
  champId: string,
  ownedIds: string[],
  enemyTeamIds: string[],
  excludeIds: string[] = []
): AramAugmentOffer[] {
  const champ = CHAMP_BY_ID[champId] ?? CHAMPIONS[0];
  const ex = new Set<string>([...ownedIds, ...excludeIds]);
  const tierPool = HEXTECH_AUGMENTS.filter((a) => a.tier === tier && !ex.has(a.id));
  const fallbackPool = tierPool.length >= 3 ? tierPool : HEXTECH_AUGMENTS.filter((a) => !ex.has(a.id));

  // Weighted smart roll: guarantee at least 1 strong fit so draft feels authentic to LoL Hextech ARAM
  const scoredAll = fallbackPool.map((a) => ({
    aug: a,
    eval: evaluateAugmentFit(champ, a, ownedIds, enemyTeamIds)
  }));
  scoredAll.sort((a, b) => b.eval.fitScore - a.eval.fitScore);

  const chosen: typeof scoredAll = [];
  if (scoredAll.length > 0) {
    // 1 top-half pick + 2 random distinct picks from remaining pool
    const topSlice = scoredAll.slice(0, Math.min(4, scoredAll.length));
    const first = topSlice[Math.floor(Math.random() * topSlice.length)];
    chosen.push(first);
    const rest = scoredAll.filter((x) => x.aug.id !== first.aug.id);
    for (let i = rest.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [rest[i], rest[j]] = [rest[j], rest[i]];
    }
    chosen.push(...rest.slice(0, 2));
  }

  return chosen.map((c) => ({
    augId: c.aug.id,
    rerolled: false,
    ...c.eval
  }));
}

export function createAramSession(preset: AramPreset = 'standard'): AramSessionState {
  const allIds = CHAMPIONS.map((c) => c.id);
  const picked10 = pickRandomDistinct(allIds, 10, new Set());
  const blueTeam = picked10.slice(0, 5);
  const redTeam = picked10.slice(5, 10);
  const stageTiers = rollStageTiers(preset);
  const offers = rollAugmentOffers(stageTiers[0], blueTeam[0], [], redTeam);

  return {
    preset,
    blueTeam,
    redTeam,
    bench: [],
    rerollsLeft: 2,
    stageIndex: 0,
    stageTiers,
    currentOffers: offers,
    pickedAugments: [],
    enemyAugments: [],
    pandoraLog: null,
    clashReport: null
  };
}

/** Uses 1 Howling Abyss Dice Reroll: sends current hero to shared bench & rolls a fresh hero! */
export function rerollPlayerChampion(state: AramSessionState): AramSessionState {
  if (state.rerollsLeft <= 0) return state;
  const used = new Set([...state.blueTeam, ...state.redTeam, ...state.bench]);
  const [fresh] = pickRandomDistinct(CHAMPIONS.map((c) => c.id), 1, used);
  if (!fresh) return state;

  const oldHero = state.blueTeam[0];
  const nextBlue = [fresh, ...state.blueTeam.slice(1)];
  const nextBench = [oldHero, ...state.bench].slice(0, 8);
  const nextOffers =
    state.stageIndex < 4
      ? rollAugmentOffers(state.stageTiers[state.stageIndex], fresh, state.pickedAugments, state.redTeam)
      : [];

  return {
    ...state,
    blueTeam: nextBlue,
    bench: nextBench,
    rerollsLeft: state.rerollsLeft - 1,
    currentOffers: nextOffers,
    clashReport: null
  };
}

/** Swaps active player hero with a hero sitting on the team bench or manually chosen from full roster. */
export function swapPlayerChampion(state: AramSessionState, newChampId: string, fromBench: boolean): AramSessionState {
  if (!CHAMP_BY_ID[newChampId] || state.blueTeam[0] === newChampId) return state;
  const oldHero = state.blueTeam[0];
  let nextBlue = [newChampId, ...state.blueTeam.slice(1)];
  let nextBench = [...state.bench];

  if (fromBench) {
    nextBench = nextBench.filter((id) => id !== newChampId);
    nextBench.unshift(oldHero);
  } else {
    // Ensure no duplicate inside blueTeam
    nextBlue = [newChampId, ...state.blueTeam.slice(1).map((id) => (id === newChampId ? oldHero : id))];
  }

  const nextOffers =
    state.stageIndex < 4
      ? rollAugmentOffers(state.stageTiers[state.stageIndex], newChampId, state.pickedAugments, state.redTeam)
      : [];

  return {
    ...state,
    blueTeam: nextBlue,
    bench: nextBench,
    currentOffers: nextOffers,
    clashReport: null
  };
}

/** Rerolls a single card slot (0, 1, or 2) in the 3-choice Hextech Augment offer — authentic ARAM Mayhem per-slot D-roll! */
export function rerollSingleAugmentOffer(state: AramSessionState, slotIdx: number): AramSessionState {
  if (state.stageIndex >= 4) return state;
  const slot = state.currentOffers[slotIdx];
  if (!slot || slot.rerolled) return state;

  const tier = state.stageTiers[state.stageIndex];
  const exclude = [...state.pickedAugments, ...state.currentOffers.map((o) => o.augId)];
  const [replacement] = rollAugmentOffers(tier, state.blueTeam[0], state.pickedAugments, state.redTeam, exclude);
  if (!replacement) return state;

  const nextOffers = [...state.currentOffers];
  nextOffers[slotIdx] = { ...replacement, rerolled: true };
  return { ...state, currentOffers: nextOffers };
}

/** Picks one Hextech Augment for the current level stage (handles Pandora's Box live Prismatic transmutation!). */
export function selectAramAugment(state: AramSessionState, augId: string): AramSessionState {
  if (state.stageIndex >= 4 || !AUGMENT_BY_ID[augId]) return state;

  let nextPicked = [...state.pickedAugments, augId];
  let pandoraLog: BiText | null = null;

  // Authentic Pandora's Box effect: transmutes ALL owned augments into random Prismatics!
  if (augId === 'pandora_box') {
    const prisIds = HEXTECH_AUGMENTS.filter((a) => a.tier === 'prismatic' && a.id !== 'pandora_box').map((a) => a.id);
    const rolled = pickRandomDistinct(prisIds, nextPicked.length, new Set());
    nextPicked = rolled;
    const namesEn = rolled.map((id) => AUGMENT_BY_ID[id]?.name.en).join(' + ');
    const namesZh = rolled.map((id) => AUGMENT_BY_ID[id]?.name.zh).join(' + ');
    pandoraLog = {
      en: `Pandora's Box triggered! Transmuted all ${rolled.length} slots into Prismatics: ${namesEn}!`,
      zh: `潘朵拉的盒子生效！全部 ${rolled.length} 个海克斯槽位已蜕变为棱彩：${namesZh}！`
    };
  }

  // AI enemy carry simultaneously selects a fitting augment of the same tier
  const tier = state.stageTiers[state.stageIndex];
  const enemyOffer = rollAugmentOffers(tier, state.redTeam[0], state.enemyAugments, state.blueTeam);
  const enemyBest = [...enemyOffer].sort((a, b) => b.fitScore - a.fitScore)[0];
  const nextEnemyAugs = enemyBest ? [...state.enemyAugments, enemyBest.augId] : state.enemyAugments;

  const nextStage = state.stageIndex + 1;
  const nextOffers =
    nextStage < 4 ? rollAugmentOffers(state.stageTiers[nextStage], state.blueTeam[0], nextPicked, state.redTeam) : [];

  return {
    ...state,
    stageIndex: nextStage,
    pickedAugments: nextPicked,
    enemyAugments: nextEnemyAugs,
    currentOffers: nextOffers,
    pandoraLog,
    clashReport: null
  };
}

export interface AramPowerBreakdown {
  blueWinProb: number;
  redWinProb: number;
  bluePoke: number;
  blueEngage: number;
  blueSustain: number;
  blueHaste: number;
  blueDpsIndex: number;
  redPoke: number;
  redEngage: number;
  redSustain: number;
  synergyNotes: BiText[];
}

export function computeAramBridgePower(state: AramSessionState): AramPowerBreakdown {
  const sumTeam = (ids: string[]) => {
    let poke = 0;
    let engage = 0;
    let tf = 0;
    let scaling = 0;
    for (const id of ids) {
      const c = CHAMP_BY_ID[id];
      if (!c) continue;
      poke += c.scores.poke;
      engage += c.scores.engage;
      tf += c.scores.teamfight;
      scaling += c.scores.scaling;
    }
    return { poke, engage, tf, scaling };
  };

  const b = sumTeam(state.blueTeam);
  const r = sumTeam(state.redTeam);

  let blueDpsMult = 1;
  let blueTankMult = 1;
  let blueSustainMult = 1;
  let blueHaste = 25;
  let bluePokeBonus = 0;
  let blueEngageBonus = 0;
  let blueAugLift = 0;

  const playerChamp = CHAMP_BY_ID[state.blueTeam[0]] ?? CHAMPIONS[0];
  for (const augId of state.pickedAugments) {
    const a = AUGMENT_BY_ID[augId];
    if (!a) continue;
    const fit = evaluateAugmentFit(playerChamp, a, state.pickedAugments, state.redTeam);
    blueAugLift += fit.wrDelta * 0.9;
    blueDpsMult += (a.mods.dpsMult ?? 0) + (a.mods.burstMult ?? 0) * 0.65;
    blueTankMult += a.mods.tankMult ?? 0;
    blueSustainMult += a.mods.sustainMult ?? 0;
    blueHaste += a.mods.hasteBonus ?? 0;
    bluePokeBonus += a.mods.pokeBonus ?? 0;
    blueEngageBonus += a.mods.engageBonus ?? 0;
  }

  let redAugLift = 0;
  const enemyChamp = CHAMP_BY_ID[state.redTeam[0]] ?? CHAMPIONS[1];
  for (const augId of state.enemyAugments) {
    const a = AUGMENT_BY_ID[augId];
    if (!a) continue;
    redAugLift += evaluateAugmentFit(enemyChamp, a, state.enemyAugments, state.blueTeam).wrDelta * 0.78;
  }

  const blueScore = b.poke * 1.15 + b.engage * 1.25 + b.tf * 1.35 + b.scaling * 0.9 + blueAugLift * 2.2;
  const redScore = r.poke * 1.15 + r.engage * 1.25 + r.tf * 1.35 + r.scaling * 0.9 + redAugLift * 2.2;
  const blueWinProb = Math.max(24, Math.min(82, Math.round(50 + (blueScore - redScore) * 0.85)));

  const synergyNotes: BiText[] = [];
  if (blueSustainMult >= 1.35) {
    synergyNotes.push({
      en: 'High Bridge Sustain — can outlast poke wars without dying to buy.',
      zh: '极高单线续航能力——消耗战中持续回血，无需频繁送塔回家。'
    });
  }
  if (blueHaste >= 85) {
    synergyNotes.push({
      en: `Hyper-Haste Engine (${blueHaste} AH) — non-stop waveclear & spell cycling.`,
      zh: `超级技能急速引擎（${blueHaste} 急速）——清线与技能循环几乎零真空期。`
    });
  }
  if (b.engage + blueEngageBonus >= r.poke + 4) {
    synergyNotes.push({
      en: 'Hard-Engage Snowball Advantage — punish enemy backline off cooldown.',
      zh: '雪球强开优势显著——果断找机会飞雪球开团强杀敌方长手脆皮。'
    });
  } else if (b.poke + bluePokeBonus >= r.engage + 4) {
    synergyNotes.push({
      en: 'Long-Range Siege Poke Edge — whittle enemies before committing.',
      zh: '超远射程 Poke 压制——团前消耗压血线，拉扯防对手突脸。'
    });
  }

  return {
    blueWinProb,
    redWinProb: 100 - blueWinProb,
    bluePoke: Math.min(100, Math.round((b.poke / 50) * 100 + bluePokeBonus * 4)),
    blueEngage: Math.min(100, Math.round((b.engage / 50) * 100 + blueEngageBonus * 4)),
    blueSustain: Math.min(100, Math.round(35 + (blueSustainMult - 1) * 85 + (blueTankMult - 1) * 35)),
    blueHaste,
    blueDpsIndex: Math.round(blueDpsMult * 100),
    redPoke: Math.min(100, Math.round((r.poke / 50) * 100)),
    redEngage: Math.min(100, Math.round((r.engage / 50) * 100)),
    redSustain: Math.min(100, Math.round(38 + state.enemyAugments.length * 9)),
    synergyNotes
  };
}

/** Runs an interactive Howling Abyss 5v5 Hextech Bridge Clash simulation using both teams & picked augments! */
export function simulateBridgeClash(state: AramSessionState): AramClashReport {
  const power = computeAramBridgePower(state);
  const playerChamp = CHAMP_BY_ID[state.blueTeam[0]] ?? CHAMPIONS[0];
  const enemyChamp = CHAMP_BY_ID[state.redTeam[0]] ?? CHAMPIONS[1];
  const topAug = state.pickedAugments.length > 0 ? AUGMENT_BY_ID[state.pickedAugments[state.pickedAugments.length - 1]] : null;

  const winRoll = power.blueWinProb + (Math.random() * 14 - 7);
  const winner: 'blue' | 'red' = winRoll >= 50 ? 'blue' : 'red';
  const blueDamage = Math.round(18500 * (power.blueDpsIndex / 100) * (winner === 'blue' ? 1.18 : 0.92));
  const redDamage = Math.round(17800 * (1 + state.enemyAugments.length * 0.14) * (winner === 'red' ? 1.16 : 0.9));

  const events: BiText[] = [
    {
      en: `[00:05] Mark/Dash Snowball lands on ${enemyChamp.name}! Blue frontline dives past the Howling Abyss Health Relic.`,
      zh: `[00:05] 强化雪球精准命中 ${enemyChamp.zhName}！蓝色方越过嚎哭深渊治疗包果断先手开团。`
    },
    topAug
      ? {
          en: `[00:11] ${playerChamp.name} activates [${topAug.name.en}] — ${topAug.desc.en}`,
          zh: `[00:11] ${playerChamp.zhName} 触发海克斯强化【${topAug.name.zh}】——瞬间改写桥头团战伤害曲线！`
        }
      : {
          en: `[00:11] High-tempo 5v5 bridge brawl erupts around the outer turret choke.`,
          zh: `[00:11] 双方在嚎哭深渊一塔隘口爆发高强度 5v5 混战。`
        },
    winner === 'blue'
      ? {
          en: `[00:19] ACE! ${playerChamp.name} deals ${blueDamage.toLocaleString()} bridge DPS and pushes straight into Red Nexus!`,
          zh: `[00:19] 团灭（ACE）！${playerChamp.zhName} 打出 ${blueDamage.toLocaleString()} 爆发输出，一波推平红色方水晶！`
        }
      : {
          en: `[00:19] Red Team survives the initial burst (${redDamage.toLocaleString()} dmg) and counter-pushes — reroll for higher-synergy Prismatics!`,
          zh: `[00:19] 红色方顶住先手并打出 ${redDamage.toLocaleString()} 反打伤害——建议重随/调整海克斯组合补强前排或续航！`
        }
  ];

  return {
    winner,
    blueWinProb: power.blueWinProb,
    blueDamage,
    redDamage,
    mvpChampId: winner === 'blue' ? state.blueTeam[0] : state.redTeam[0],
    events
  };
}
