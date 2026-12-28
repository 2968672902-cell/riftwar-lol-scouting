import type { BiText } from '../types';

export type AugmentTier = 'prismatic' | 'gold' | 'silver';
export type AugmentTag = 'onhit' | 'ap' | 'ad' | 'tank' | 'haste' | 'sustain' | 'mobility' | 'crit' | 'utility' | 'chaos';

export interface HextechAugment {
  id: string;
  tier: AugmentTier;
  name: BiText;
  desc: BiText;
  tags: AugmentTag[];
  baseWrDelta: number; // baseline ARAM WR lift (%)
  /** Extra power score for specific damage/archetype profiles */
  preferredDamage?: ('AD' | 'AP' | 'MIXED')[];
  preferredRoles?: ('TOP' | 'JGL' | 'MID' | 'ADC' | 'SUP')[];
  /** Stat bonuses applied to build simulator */
  mods: {
    dpsMult?: number;
    burstMult?: number;
    tankMult?: number;
    sustainMult?: number;
    hasteBonus?: number;
    pokeBonus?: number;
    engageBonus?: number;
  };
  itemHint: BiText;
}

export const HEXTECH_AUGMENTS: HextechAugment[] = [
  // ================= PRISMATIC (棱彩阶 · 10) =================
  {
    id: 'giant_slayer',
    tier: 'prismatic',
    name: { en: 'Giant Slayer', zh: '巨人杀手' },
    desc: {
      en: 'Become smaller, gain +18% Move Speed, and deal up to +32% bonus damage to enemies with higher Max HP.',
      zh: '体型缩小并获得 +18% 常驻移速，对最大生命值高于你的敌人造成最高 +32% 额外伤害。'
    },
    tags: ['ad', 'ap', 'mobility'],
    baseWrDelta: 5.8,
    preferredRoles: ['ADC', 'MID'],
    mods: { dpsMult: 0.28, pokeBonus: 1.2 },
    itemHint: { en: 'Lord Dominik’s / Liandry’s Torment shreds frontline tanks.', zh: '搭配多米尼克领主或兰德里的折磨，融化前排坦克。' }
  },
  {
    id: 'pandora_box',
    tier: 'prismatic',
    name: { en: "Pandora's Box", zh: '潘朵拉的盒子' },
    desc: {
      en: 'Transmutes ALL of your current augments into random Prismatic-tier augments! High-roll chaos.',
      zh: '将你当前拥有的全部海克斯符文立即随机蜕变为「棱彩阶」符文！追求极限上限的赌狗神器。'
    },
    tags: ['chaos'],
    baseWrDelta: 4.5,
    mods: { dpsMult: 0.22, burstMult: 0.22, tankMult: 0.15 },
    itemHint: { en: 'Adapt core items immediately to whatever Prismatic combo rolls!', zh: '蜕变后根据新棱彩组合立刻灵活转出对应核心装！' }
  },
  {
    id: 'draw_your_sword',
    tier: 'prismatic',
    name: { en: 'Draw Your Sword', zh: '亮出你的剑' },
    desc: {
      en: 'Become Melee (200 range) and gain +35% AD, +35% Max HP, +30% Attack Speed, +25% Lifesteal & +25% Move Speed.',
      zh: '变为近战（200 射程），但获得恐怖的 +35% 攻击力、+35% 生命值、+30% 攻速、+25% 生命偷取与移速！'
    },
    tags: ['ad', 'onhit', 'sustain', 'tank'],
    baseWrDelta: 5.4,
    preferredDamage: ['AD', 'MIXED'],
    preferredRoles: ['ADC'],
    mods: { dpsMult: 0.34, tankMult: 0.32, sustainMult: 0.35, engageBonus: 1.5 },
    itemHint: { en: 'Deaths Dance + Sterak’s Gage turns marksmen into unkillable raid bosses.', zh: '死亡之舞 + 血手 + 饮血剑，射手秒变站撸不死战神。' }
  },
  {
    id: 'tap_dancer',
    tier: 'prismatic',
    name: { en: 'Tap Dancer', zh: '踢踏舞' },
    desc: {
      en: 'Every attack grants stacking Move Speed; gain Attack Speed equal to 10% of your total Move Speed.',
      zh: '每次普攻无限叠加移速，并按总移速的 10% 转化为巨额攻速，走 A 拉扯天花板。'
    },
    tags: ['onhit', 'ad', 'mobility'],
    baseWrDelta: 5.2,
    preferredDamage: ['AD', 'MIXED'],
    preferredRoles: ['ADC', 'TOP'],
    mods: { dpsMult: 0.36, pokeBonus: 0.8 },
    itemHint: { en: 'Phantom Dancer + Kraken Slayer + Swiftness Boots.', zh: '幻影之舞 + 海妖杀手 + 三速鞋，拉扯直接起飞。' }
  },
  {
    id: 'dual_wield',
    tier: 'prismatic',
    name: { en: 'Dual Wield', zh: '双刀流' },
    desc: {
      en: 'Fire a second bolt at 50% effectiveness applying full on-hit effects; total Attack Speed is uncapped.',
      zh: '普攻额外射出一发 50% 效力的附带攻击特效弹体，且大幅突破攻速上限。'
    },
    tags: ['onhit', 'ad'],
    baseWrDelta: 5.9,
    preferredDamage: ['AD', 'MIXED'],
    preferredRoles: ['ADC', 'TOP'],
    mods: { dpsMult: 0.42 },
    itemHint: { en: 'Guinsoo’s Rageblade + Blade of the Ruined King + Terminus.', zh: '鬼索的狂暴之刃 + 破败王者之刃 + 界弓，特效瞬间蒸发对手。' }
  },
  {
    id: 'jeweled_gauntlet',
    tier: 'prismatic',
    name: { en: 'Jeweled Gauntlet', zh: '珠光护手' },
    desc: {
      en: 'Your abilities can Critically Strike (+25% Crit Chance, scaling further with Ability Power).',
      zh: '所有技能均可暴击（附带 +25% 基础暴击率，并随法术强度额外提升暴击率）。'
    },
    tags: ['ap', 'crit'],
    baseWrDelta: 6.1,
    preferredDamage: ['AP', 'MIXED'],
    preferredRoles: ['MID', 'TOP', 'ADC'],
    mods: { burstMult: 0.42, pokeBonus: 1.6 },
    itemHint: { en: 'Infinity Edge + Rabadon’s Deathcap + Shadowflame one-shots backlines.', zh: '无尽之刃 + 灭世者的死亡之帽 + 影焰，技能暴击一发秒杀后排。' }
  },
  {
    id: 'eureka',
    tier: 'prismatic',
    name: { en: 'Eureka', zh: '尤里卡' },
    desc: {
      en: 'Gain Ability Haste equal to 25% of your Ability Power — turns late-game mages into machine guns.',
      zh: '获得等同于 25% 法术强度的技能急速，后期法强破千直接无限丢技能。'
    },
    tags: ['ap', 'haste'],
    baseWrDelta: 5.5,
    preferredDamage: ['AP'],
    preferredRoles: ['MID', 'SUP'],
    mods: { dpsMult: 0.25, burstMult: 0.24, hasteBonus: 95, pokeBonus: 1.8 },
    itemHint: { en: 'Seraph’s Embrace + Rabadon’s Deathcap maximizes AP-to-Haste conversion.', zh: '大天使之杖 + 帽子最大化法强转急速收益。' }
  },
  {
    id: 'goliath',
    tier: 'prismatic',
    name: { en: 'Goliath', zh: '歌利亚巨人' },
    desc: {
      en: 'Grow +50% larger, gaining +35% Max Health and +15% Adaptive Force for unstoppable frontline presence.',
      zh: '体型暴涨 +50%，获得 +35% 最大生命值与 +15% 自适应之力，桥头铁闸。'
    },
    tags: ['tank', 'sustain'],
    baseWrDelta: 5.1,
    preferredRoles: ['TOP', 'JGL', 'SUP'],
    mods: { tankMult: 0.44, dpsMult: 0.14, engageBonus: 1.8 },
    itemHint: { en: 'Heartsteel + Overlord’s Bloodmail / Riftmaker scales infinitely with Max HP.', zh: '心之钢 + 霸王血铠 / 峡谷制造者，血量越多伤害越离谱。' }
  },
  {
    id: 'back_to_basics',
    tier: 'prismatic',
    name: { en: 'Back to Basics', zh: '返璞归真' },
    desc: {
      en: 'Your Ultimate is sealed. Gain +35% Ability Damage, +35% Healing/Shielding, and +70 Ability Haste.',
      zh: '封印大招，换取 +35% 技能伤害、+35% 治疗护盾强度与 +70 技能急速。'
    },
    tags: ['ap', 'ad', 'haste'],
    baseWrDelta: 4.3,
    preferredRoles: ['MID', 'ADC', 'TOP'],
    mods: { dpsMult: 0.3, burstMult: 0.26, hasteBonus: 70, pokeBonus: 1.5 },
    itemHint: { en: 'Insane on low-CD spammers like Ezreal, Jayce, Corki & Karma.', zh: '极度适配伊泽瑞尔、杰斯、飞机、卡尔玛等高频小技能英雄。' }
  },
  {
    id: 'blade_waltz',
    tier: 'prismatic',
    name: { en: 'Blade Waltz', zh: '利刃华尔兹' },
    desc: {
      en: 'Active: Become untargetable and blink-strike enemies 8 times rapidly, applying on-hit effects.',
      zh: '主动技能：进入不可选取状态并极速斩击敌人 8 次，每次均触发攻击特效。'
    },
    tags: ['ad', 'onhit', 'mobility'],
    baseWrDelta: 4.9,
    preferredDamage: ['AD', 'MIXED'],
    preferredRoles: ['TOP', 'JGL', 'MID'],
    mods: { burstMult: 0.34, engageBonus: 2.0 },
    itemHint: { en: 'Ravenous Hydra + Sundered Sky makes every slash cleave the whole bridge.', zh: '贪欲九头蛇 + 焚天，无敌斩进场瞬间融化敌方全队。' }
  },

  // ================= GOLD (黄金阶 · 10) =================
  {
    id: 'vampirism',
    tier: 'gold',
    name: { en: 'Vampirism', zh: '吸血习性' },
    desc: {
      en: 'Gain +30% Omnivamp (ally healing & base HP regen disabled). Never leave the bridge.',
      zh: '获得高达 +30% 全能吸血（代价是无法享受基础回血与队友治疗），输出位续航神器。'
    },
    tags: ['sustain', 'ad', 'ap'],
    baseWrDelta: 4.4,
    preferredRoles: ['ADC', 'MID', 'TOP'],
    mods: { sustainMult: 0.42, tankMult: 0.14 },
    itemHint: { en: 'Spirit Visage amplifies 30% Omnivamp even further on bruisers.', zh: '战士可补振奋铠甲把全能吸血拉到极致。' }
  },
  {
    id: 'celestial_veil',
    tier: 'gold',
    name: { en: 'Spell Shield Veil', zh: '防护面纱' },
    desc: {
      en: 'Every 14s, gain a Banshee-like Spell Shield that nullifies the next hostile ability.',
      zh: '每 14 秒周期性获得一层女妖护盾，稳定格挡敌方开团或致命消耗技能。'
    },
    tags: ['utility', 'sustain'],
    baseWrDelta: 3.9,
    preferredRoles: ['ADC', 'MID', 'SUP'],
    mods: { tankMult: 0.22, sustainMult: 0.14 },
    itemHint: { en: 'Counters hook supports & Snowball engage comps cleanly.', zh: '完美反制钩子硬辅与雪球强开阵容，脆皮容错拉满。' }
  },
  {
    id: 'recursion',
    tier: 'gold',
    name: { en: 'Recursion', zh: '循环往复' },
    desc: {
      en: 'Gain +60 Ability Haste immediately — massive uptime on poke, shields, and CC chains.',
      zh: '直接获得 +60 技能急速，极大提升消耗、护盾与控制链循环频率。'
    },
    tags: ['haste', 'ap', 'utility'],
    baseWrDelta: 4.1,
    preferredDamage: ['AP', 'MIXED'],
    mods: { dpsMult: 0.18, hasteBonus: 60, pokeBonus: 1.2 },
    itemHint: { en: 'Pair with Malignance / Cosmic Drive for non-stop spell rotations.', zh: '配合残疫 / 星界驱驰实现真正无间隔放技能。' }
  },
  {
    id: 'apex_inventor',
    tier: 'gold',
    name: { en: 'Apex Inventor', zh: '尖端发明家' },
    desc: {
      en: 'Gain +300 Item Haste (75% CDR on item passives & actives like Heartsteel, Eclipse, Despair).',
      zh: '获得 +300 装备急速（装备冷却缩短至四分之一！心之钢/星蚀/无尽绝望狂触发）。'
    },
    tags: ['tank', 'haste', 'sustain'],
    baseWrDelta: 4.8,
    preferredRoles: ['TOP', 'JGL', 'SUP'],
    mods: { tankMult: 0.34, sustainMult: 0.3, dpsMult: 0.16 },
    itemHint: { en: 'Heartsteel + Unending Despair + Fimbulwinter = invincible bridge god.', zh: '心之钢 + 无尽绝望 + 末日寒冬三件套直接化身不死战神。' }
  },
  {
    id: 'executioner',
    tier: 'gold',
    name: { en: 'Executioner', zh: '裁决使' },
    desc: {
      en: 'Deal +15% damage to targets below 50% HP; Takedowns immediately reset all basic abilities!',
      zh: '对半血以下敌人增伤 +15%，参与击杀瞬间刷新全部基础技能冷却！'
    },
    tags: ['ad', 'ap', 'mobility'],
    baseWrDelta: 4.6,
    preferredRoles: ['MID', 'JGL', 'ADC'],
    mods: { burstMult: 0.3, dpsMult: 0.22 },
    itemHint: { en: 'Collector / Shadowflame guarantees chain resets in chaotic 5v5 fights.', zh: '收集者 / 影焰配合无限刷新，乱斗团战疯狂收割。' }
  },
  {
    id: 'scoped_weapons',
    tier: 'gold',
    name: { en: 'Scoped Weapons', zh: '瞄准镜' },
    desc: {
      en: 'Gain +150 Attack Range (Melee) or +75 Attack Range (Ranged) for safer bridge kiting.',
      zh: '近战获得 +150 / 远程获得 +75 攻击距离，超远安全白嫖点塔点人。'
    },
    tags: ['ad', 'onhit'],
    baseWrDelta: 4.2,
    preferredDamage: ['AD', 'MIXED'],
    preferredRoles: ['ADC', 'TOP'],
    mods: { dpsMult: 0.24, pokeBonus: 1.4 },
    itemHint: { en: 'Rapid Firecannon stacks range to absurd poke distance.', zh: '配合疾射火炮实现屏幕外超远距离点杀。' }
  },
  {
    id: 'marksmage',
    tier: 'gold',
    name: { en: 'Marksmage', zh: '魔法射手' },
    desc: {
      en: 'Your basic attacks deal bonus magic damage equal to 100% of your Ability Power.',
      zh: '普攻附带等同于 100% 法术强度的额外魔法伤害，AP 英雄点人比 AD 还痛。'
    },
    tags: ['ap', 'onhit'],
    baseWrDelta: 4.5,
    preferredDamage: ['AP', 'MIXED'],
    preferredRoles: ['MID', 'ADC'],
    mods: { dpsMult: 0.32 },
    itemHint: { en: 'Nashor’s Tooth + Rabadon’s melts towers & bruisers alike.', zh: '纳什之牙 + 帽子，点人拆塔双双起飞。' }
  },
  {
    id: 'bread_and_butter',
    tier: 'gold',
    name: { en: 'Bread and Butter', zh: '秘术专精 · Q 急速' },
    desc: {
      en: 'Your Q ability gains +200 Ability Haste — machine-gun poke & mobility.',
      zh: '你的 Q 技能直接获得 +200 技能急速，把核心 Q 技能变成 1 秒一发的机关枪。'
    },
    tags: ['haste', 'ap', 'ad'],
    baseWrDelta: 4.3,
    mods: { dpsMult: 0.22, hasteBonus: 55, pokeBonus: 1.6 },
    itemHint: { en: 'Build Tear / Muramana or Archangel’s to fuel nonstop Q spam.', zh: '补女神泪系装备解决蓝耗，全场无限 Q 压制。' }
  },
  {
    id: 'phenomenal_evil',
    tier: 'gold',
    name: { en: 'Phenomenal Evil', zh: '终极魔典叠强' },
    desc: {
      en: 'Permanently gain +1 Ability Power every time an ability damages an enemy champion.',
      zh: '技能每次命中敌方英雄永久 +1 法强，大乱斗 10 分钟轻松白嫖 200+ 法强。'
    },
    tags: ['ap'],
    baseWrDelta: 4.0,
    preferredDamage: ['AP'],
    preferredRoles: ['MID', 'SUP', 'TOP'],
    mods: { burstMult: 0.24, dpsMult: 0.2, pokeBonus: 1.1 },
    itemHint: { en: 'Blackfire Torch / Liandry’s DoT champions rack up stacks effortlessly.', zh: '黑火炬 / 大面具持续灼烧英雄叠法强效率拉满。' }
  },
  {
    id: 'courage_colossus',
    tier: 'gold',
    name: { en: 'Courage of the Colossus', zh: '巨像的勇气' },
    desc: {
      en: 'Immobilizing an enemy champion grants a massive Max-HP scaling shield (6s CD).',
      zh: '每次定身/控制敌方英雄即可获得巨额最大生命值护盾，硬辅与开团坦克神技。'
    },
    tags: ['tank', 'sustain'],
    baseWrDelta: 4.2,
    preferredRoles: ['SUP', 'JGL', 'TOP'],
    mods: { tankMult: 0.36, engageBonus: 1.9 },
    itemHint: { en: 'Fimbulwinter + Spirit Visage stacks double shields every engage.', zh: '末日寒冬 + 振奋铠甲，每次开团白嫖半管厚盾。' }
  },

  // ================= SILVER (白银阶 · 10) =================
  {
    id: 'escape_plan',
    tier: 'silver',
    name: { en: 'Escape Plan', zh: '逃跑计划' },
    desc: {
      en: 'Dropping below 35% HP triggers a large shield, +80% Move Speed, and shrinks you to dodge skillshots.',
      zh: '血量低于 35% 时触发厚护盾 + 80% 移速爆发并缩小体型，极限反打保命神技。'
    },
    tags: ['mobility', 'sustain'],
    baseWrDelta: 3.1,
    mods: { tankMult: 0.18, sustainMult: 0.16 },
    itemHint: { en: 'High-value defensive silver pick for squishy carries vs assassins.', zh: '脆皮面对刺客冲阵时性价比极高的白银保命符文。' }
  },
  {
    id: 'shadow_runner',
    tier: 'silver',
    name: { en: 'Shadow Runner', zh: '暗影疾袭' },
    desc: {
      en: 'After dashing, blinking, or taking Snowball, gain +300 Move Speed for 2s.',
      zh: '位移、闪现或飞雪球落地后立刻获得 +300 移速（持续 2 秒），极强拉扯进场。'
    },
    tags: ['mobility'],
    baseWrDelta: 2.9,
    preferredRoles: ['JGL', 'TOP', 'MID', 'ADC'],
    mods: { engageBonus: 1.4, dpsMult: 0.1 },
    itemHint: { en: 'Combos cleanly with Mark/Dash Snowball on every melee diver.', zh: '配合嚎哭深渊雪球突进，近战进场如履平地。' }
  },
  {
    id: 'adapt_ap_ad',
    tier: 'silver',
    name: { en: 'ADAPt', zh: '物理转魔法' },
    desc: {
      en: 'Converts 100% of Bonus AD into Ability Power and increases total AP by +15%.',
      zh: '将所有额外攻击力转化为法术强度，并额外获得 +15% 总法强加成！'
    },
    tags: ['ap', 'chaos'],
    baseWrDelta: 3.3,
    preferredDamage: ['AP', 'MIXED'],
    mods: { burstMult: 0.2, dpsMult: 0.14 },
    itemHint: { en: 'Unlocks Axiom Arc / Hubris / Manamune into AP mage hyperscaling!', zh: '解锁公理圆弧 / 傲慢 / 魔宗转纯法强的离谱黑科技！' }
  },
  {
    id: 'escapade_ad',
    tier: 'silver',
    name: { en: 'escAPADe', zh: '魔法转物理' },
    desc: {
      en: 'Converts 100% of Ability Power into Bonus AD and increases total AD by +15%.',
      zh: '将所有法术强度转化为额外攻击力，并额外获得 +15% 总攻击力加成！'
    },
    tags: ['ad', 'chaos'],
    baseWrDelta: 3.2,
    preferredDamage: ['AD', 'MIXED'],
    mods: { dpsMult: 0.22, burstMult: 0.14 },
    itemHint: { en: 'Rabadon’s Deathcap + Zhonya’s on AD assassins/carries!', zh: 'AD 刺客与射手直接出中娅沙漏 + 帽子叠破千攻击力！' }
  },
  {
    id: 'deft',
    tier: 'silver',
    name: { en: 'Deft', zh: '灵巧' },
    desc: {
      en: 'Gain +60% Attack Speed unconditionally — smooth early DPS spike.',
      zh: '无条件直接获得 +60% 攻击速度，普攻流英雄最稳健的前期白银过渡。'
    },
    tags: ['onhit', 'ad'],
    baseWrDelta: 3.0,
    preferredDamage: ['AD', 'MIXED'],
    preferredRoles: ['ADC', 'TOP'],
    mods: { dpsMult: 0.22 },
    itemHint: { en: 'Lets ADCs rush pure AD/Crit items without delaying attack speed.', zh: '允许射手直接裸高攻击/暴击大件而不缺手感。' }
  },
  {
    id: 'mind_to_matter',
    tier: 'silver',
    name: { en: 'Mind to Matter', zh: '心之所向' },
    desc: {
      en: 'Increase your Max Health by 50% of your Max Mana.',
      zh: '按最大法力值的 50% 转化为额外最大生命值，蓝量装直接变肉装。'
    },
    tags: ['tank', 'ap'],
    baseWrDelta: 2.8,
    preferredRoles: ['MID', 'SUP', 'TOP'],
    mods: { tankMult: 0.22 },
    itemHint: { en: 'Rod of Ages + Seraph’s + Frozen Heart grants 1,500+ free HP.', zh: '时光杖 + 大天使 + 冰心白嫖 1500+ 生命值。' }
  },
  {
    id: 'ice_cold',
    tier: 'silver',
    name: { en: 'Ice Cold', zh: '冰冷刺骨' },
    desc: {
      en: 'Your Slowing effects reduce enemy Move Speed by an additional 100 units.',
      zh: '所有减速效果额外削减 100 点移速，让敌方在桥上寸步难行。'
    },
    tags: ['utility', 'ap'],
    baseWrDelta: 2.7,
    preferredRoles: ['SUP', 'MID', 'ADC'],
    mods: { pokeBonus: 1.2, engageBonus: 0.8 },
    itemHint: { en: 'Rylai’s Crystal Scepter / Serylda’s Grudge turns every spell into a root.', zh: '冰杖 / 赛瑞尔达的怨恨让每个消耗技能都像禁锢。' }
  },
  {
    id: 'erosion',
    tier: 'silver',
    name: { en: 'Erosion', zh: '侵蚀' },
    desc: {
      en: 'Damaging enemies shreds 3% Armor & Magic Resist for 4s (stacks up to 30%).',
      zh: '造成伤害削减目标 3% 双抗（最高叠加 30%），全队共享破甲破魔收益。'
    },
    tags: ['ad', 'ap', 'utility'],
    baseWrDelta: 3.1,
    mods: { dpsMult: 0.16, burstMult: 0.12 },
    itemHint: { en: 'Massive team-wide multiplier for DoT mages & hurricane ADCs.', zh: '持续伤害法师与飓风射手帮全队拉满 30% 穿抗。' }
  },
  {
    id: 'first_aid',
    tier: 'silver',
    name: { en: 'First Aid Kit', zh: '急救包' },
    desc: {
      en: 'Gain +25% Heal & Shield Power — directly overcomes the ARAM ally-heal penalty.',
      zh: '获得 +25% 治疗与护盾强度，直接抵消大乱斗对队友治疗的削弱光环。'
    },
    tags: ['sustain', 'utility'],
    baseWrDelta: 2.9,
    preferredRoles: ['SUP'],
    mods: { sustainMult: 0.34, tankMult: 0.1 },
    itemHint: { en: 'Moonstone Renewer + Dawncore makes enchanters oppressive.', zh: '月石再生器 + 黎明核心让软辅保人能力逆天。' }
  },
  {
    id: 'snowball_upgrade',
    tier: 'silver',
    name: { en: 'Mark: Flash Freeze', zh: '强化雪球 · 极寒突袭' },
    desc: {
      en: 'Mark/Dash (Snowball) cooldown -40% and triggers an AoE frost burst on arrival.',
      zh: '嚎哭深渊雪球冷却缩减 40%，二段飞进场落地瞬间炸出范围冰霜爆发。'
    },
    tags: ['mobility', 'tank'],
    baseWrDelta: 3.2,
    preferredRoles: ['TOP', 'JGL', 'SUP'],
    mods: { engageBonus: 2.2, burstMult: 0.12 },
    itemHint: { en: 'Turns every engage tank & bruiser into a nonstop backline threat.', zh: '开团坦克与战士 20 秒一次强开，彻底摧毁长手 Poke 阵。' }
  }
];

export const AUGMENT_BY_ID: Record<string, HextechAugment> = Object.fromEntries(HEXTECH_AUGMENTS.map((a) => [a.id, a]));
