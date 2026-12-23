import type { ProTeam } from '../types';

export const PRO_TEAMS: ProTeam[] = [
  {
    id: 'c9',
    name: 'Cloud9 Kia',
    tag: 'C9',
    region: 'LTA',
    accent: '#00AEEF',
    playstyle: { en: 'High-Tempo Skirmish & Top-Jungle Dive', zh: '高节奏中野对抗与上野越塔强开' },
    identitySummary: {
      en: 'Plays aggressively around Blaber early Voidgrub skirmishes and Thanatos carry-top flank angles. High Blue-side conversion with decisive Baron setups.',
      zh: '围绕 Blaber 前期巢虫团战与 Thanatos 战士边路切入建立节奏，蓝色方滚雪球转化率极高，大龙逼团果断。'
    },
    roster: [
      {
        id: 'c9-top',
        handle: 'Thanatos',
        role: 'TOP',
        nationality: 'KR',
        kda: 4.4,
        csm: 8.7,
        dmgShare: 24.1,
        gd15: 620,
        killPart: 64,
        visionPerMin: 1.05,
        pool: [
          { champId: 'ambessa', games: 9, winRate: 78, kda: 5.1, csPerMin: 8.9, gd15: 790, comfort: 'signature' },
          { champId: 'ksante', games: 11, winRate: 73, kda: 4.8, csPerMin: 8.5, gd15: 440, comfort: 'signature' },
          { champId: 'rumble', games: 7, winRate: 71, kda: 4.3, csPerMin: 8.4, gd15: 680, comfort: 'meta' },
          { champId: 'jax', games: 6, winRate: 67, kda: 4.1, csPerMin: 9.1, gd15: 510, comfort: 'meta' },
          { champId: 'gnar', games: 5, winRate: 60, kda: 3.9, csPerMin: 8.6, gd15: 380, comfort: 'meta' },
          { champId: 'renekton', games: 4, winRate: 75, kda: 4.6, csPerMin: 8.3, gd15: 590, comfort: 'pocket' }
        ]
      },
      {
        id: 'c9-jgl',
        handle: 'Blaber',
        role: 'JGL',
        nationality: 'US',
        kda: 4.6,
        csm: 6.4,
        dmgShare: 18.2,
        gd15: 540,
        killPart: 77,
        visionPerMin: 1.42,
        pool: [
          { champId: 'vi', games: 10, winRate: 80, kda: 5.4, csPerMin: 6.1, gd15: 610, comfort: 'signature' },
          { champId: 'skarner', games: 9, winRate: 78, kda: 5.2, csPerMin: 6.3, gd15: 530, comfort: 'signature' },
          { champId: 'wukong', games: 7, winRate: 71, kda: 4.5, csPerMin: 6.2, gd15: 480, comfort: 'meta' },
          { champId: 'viego', games: 6, winRate: 67, kda: 4.8, csPerMin: 6.8, gd15: 420, comfort: 'meta' },
          { champId: 'sejuani', games: 5, winRate: 60, kda: 4.0, csPerMin: 5.9, gd15: 290, comfort: 'meta' },
          { champId: 'leesin', games: 4, winRate: 75, kda: 4.9, csPerMin: 6.0, gd15: 650, comfort: 'pocket' }
        ]
      },
      {
        id: 'c9-mid',
        handle: 'Loki',
        role: 'MID',
        nationality: 'KR',
        kda: 5.1,
        csm: 9.2,
        dmgShare: 26.8,
        gd15: 410,
        killPart: 72,
        visionPerMin: 1.18,
        pool: [
          { champId: 'aurora', games: 8, winRate: 75, kda: 5.8, csPerMin: 9.1, gd15: 540, comfort: 'signature' },
          { champId: 'azir', games: 10, winRate: 70, kda: 5.3, csPerMin: 9.5, gd15: 420, comfort: 'signature' },
          { champId: 'yone', games: 7, winRate: 71, kda: 4.9, csPerMin: 9.4, gd15: 380, comfort: 'meta' },
          { champId: 'ori', games: 6, winRate: 67, kda: 5.0, csPerMin: 9.1, gd15: 310, comfort: 'meta' },
          { champId: 'ahri', games: 6, winRate: 67, kda: 5.4, csPerMin: 8.8, gd15: 290, comfort: 'meta' },
          { champId: 'sylas', games: 5, winRate: 60, kda: 4.6, csPerMin: 8.6, gd15: 210, comfort: 'pocket' }
        ]
      },
      {
        id: 'c9-adc',
        handle: 'Zven',
        role: 'ADC',
        nationality: 'DK',
        kda: 5.6,
        csm: 9.6,
        dmgShare: 24.9,
        gd15: 360,
        killPart: 70,
        visionPerMin: 1.15,
        pool: [
          { champId: 'varus', games: 9, winRate: 78, kda: 6.1, csPerMin: 9.5, gd15: 480, comfort: 'signature' },
          { champId: 'kaisa', games: 8, winRate: 75, kda: 5.8, csPerMin: 9.7, gd15: 390, comfort: 'signature' },
          { champId: 'ezreal', games: 7, winRate: 71, kda: 5.9, csPerMin: 9.4, gd15: 320, comfort: 'meta' },
          { champId: 'kalista', games: 6, winRate: 67, kda: 5.2, csPerMin: 9.2, gd15: 520, comfort: 'meta' },
          { champId: 'jinx', games: 5, winRate: 80, kda: 6.4, csPerMin: 10.1, gd15: 250, comfort: 'pocket' },
          { champId: 'ashe', games: 5, winRate: 60, kda: 5.0, csPerMin: 9.0, gd15: 280, comfort: 'meta' }
        ]
      },
      {
        id: 'c9-sup',
        handle: 'Vulcan',
        role: 'SUP',
        nationality: 'CA',
        kda: 4.3,
        csm: 1.3,
        dmgShare: 6.0,
        gd15: 190,
        killPart: 79,
        visionPerMin: 3.18,
        pool: [
          { champId: 'rell', games: 10, winRate: 80, kda: 4.9, csPerMin: 1.3, gd15: 240, comfort: 'signature' },
          { champId: 'nautilus', games: 9, winRate: 78, kda: 4.4, csPerMin: 1.2, gd15: 210, comfort: 'signature' },
          { champId: 'rakan', games: 7, winRate: 71, kda: 5.1, csPerMin: 1.3, gd15: 180, comfort: 'meta' },
          { champId: 'alistar', games: 6, winRate: 67, kda: 4.2, csPerMin: 1.2, gd15: 150, comfort: 'meta' },
          { champId: 'renata', games: 5, winRate: 60, kda: 4.5, csPerMin: 1.4, gd15: 130, comfort: 'meta' },
          { champId: 'braum', games: 4, winRate: 75, kda: 4.7, csPerMin: 1.2, gd15: 170, comfort: 'pocket' }
        ]
      }
    ],
    macro: {
      gamesPlayed: 38,
      overallWr: 68.4,
      blueWr: 76.2,
      redWr: 58.8,
      avgDurationMin: 29.8,
      gd15: 1480,
      firstBloodRate: 66,
      firstTowerRate: 68,
      sixGrubRate: 64,
      firstDrakeRate: 58,
      heraldRate: 66,
      atakhanRate: 63,
      baronRate: 71,
      earlyWr: 74,
      midWr: 68,
      lateWr: 59,
      goldCurve: [0, 320, 890, 1480, 2350, 3420, 4280, 4950],
      earlyPath: [
        { x: 26, y: 74, time: '1:30', label: { en: 'Bot Buff Start', zh: '下半区红/蓝开' } },
        { x: 22, y: 58, time: '2:15', label: { en: 'Gromp / Raptors', zh: '速刷三组野怪' } },
        { x: 25, y: 34, time: '3:05', label: { en: 'Top Quadrant Clear', zh: '速三转上半区' } },
        { x: 38, y: 27, time: '3:28', label: { en: 'Top Crab Contest', zh: '强抢上河蟹' } },
        { x: 24, y: 16, time: '3:50', label: { en: 'Top Dive / Counter-Gank', zh: '越上路一塔' } }
      ],
      gankZones: [
        { lane: 'TOP', x: 20, y: 18, pct: 46, successRate: 71 },
        { lane: 'MID', x: 49, y: 49, pct: 32, successRate: 64 },
        { lane: 'BOT', x: 80, y: 82, pct: 22, successRate: 58 }
      ],
      wardHotspots: [
        { x: 36, y: 32, intensity: 0.92, type: 'control', label: { en: 'Grub Pit Control', zh: '巢虫坑真眼封锁' } },
        { x: 56, y: 36, intensity: 0.85, type: 'deep', label: { en: 'Enemy Raptors Deep', zh: '敌方F6深视野' } },
        { x: 64, y: 66, intensity: 0.78, type: 'control', label: { en: 'Drake Pixel Brush', zh: '小龙河道点位眼' } },
        { x: 43, y: 57, intensity: 0.72, type: 'stealth', label: { en: 'Mid Lane-Push Ward', zh: '中路压线防Gank眼' } }
      ]
    },
    recentMatches: [
      {
        id: 'C9-M1',
        date: '2026-12-14',
        tournament: 'LTA North Split',
        opponentTag: 'TL',
        side: 'blue',
        win: true,
        durationMin: 28,
        kills: 19,
        deaths: 8,
        gd15: 2150,
        grubs: 6,
        drakes: 3,
        barons: 1,
        picks: ['ambessa', 'vi', 'aurora', 'varus', 'rell'],
        oppPicks: ['ksante', 'sejuani', 'azir', 'kaisa', 'rakan'],
        source: 'CURATED'
      },
      {
        id: 'C9-M2',
        date: '2026-12-12',
        tournament: 'LTA North Split',
        opponentTag: 'FLY',
        side: 'red',
        win: false,
        durationMin: 34,
        kills: 11,
        deaths: 16,
        gd15: -820,
        grubs: 2,
        drakes: 2,
        barons: 0,
        picks: ['gnar', 'wukong', 'ori', 'ezreal', 'nautilus'],
        oppPicks: ['rumble', 'skarner', 'yone', 'kalista', 'renata'],
        source: 'CURATED'
      },
      {
        id: 'C9-M3',
        date: '2026-12-09',
        tournament: 'LTA North Split',
        opponentTag: 'FLY',
        side: 'blue',
        win: true,
        durationMin: 30,
        kills: 17,
        deaths: 10,
        gd15: 1640,
        grubs: 5,
        drakes: 4,
        barons: 1,
        picks: ['ksante', 'skarner', 'azir', 'kaisa', 'nautilus'],
        oppPicks: ['renekton', 'zyra', 'corki', 'varus', 'braum'],
        source: 'CURATED'
      }
    ]
  },

  {
    id: 'fly',
    name: 'FlyQuest',
    tag: 'FLY',
    region: 'LTA',
    accent: '#22C55E',
    playstyle: { en: 'Jungle-Centric Tempo & Creative Flex Pockets', zh: '野核节奏主导与独特摇摆黑科技' },
    identitySummary: {
      en: 'Inspired dictates early jungle pathing & objective timers with high-clear AP/tank picks, while Bwipo introduces disruptive lane swaps and unconventional top-lane counters.',
      zh: 'Inspired 擅长极速刷野与资源时间点精准压制，配合 Bwipo 非常规边路换线和奇兵克制，中期团战拉扯极强。'
    },
    roster: [
      {
        id: 'fly-top',
        handle: 'Bwipo',
        role: 'TOP',
        nationality: 'BE',
        kda: 3.9,
        csm: 8.2,
        dmgShare: 22.4,
        gd15: 340,
        killPart: 67,
        visionPerMin: 1.15,
        pool: [
          { champId: 'rumble', games: 9, winRate: 78, kda: 4.5, csPerMin: 8.3, gd15: 590, comfort: 'signature' },
          { champId: 'renekton', games: 8, winRate: 75, kda: 4.2, csPerMin: 8.4, gd15: 480, comfort: 'signature' },
          { champId: 'ksante', games: 7, winRate: 71, kda: 4.0, csPerMin: 8.1, gd15: 250, comfort: 'meta' },
          { champId: 'ornn', games: 6, winRate: 67, kda: 4.4, csPerMin: 7.8, gd15: 110, comfort: 'meta' },
          { champId: 'aatrox', games: 4, winRate: 50, kda: 3.2, csPerMin: 8.0, gd15: -120, comfort: 'pocket' }
        ]
      },
      {
        id: 'fly-jgl',
        handle: 'Inspired',
        role: 'JGL',
        nationality: 'PL',
        kda: 5.5,
        csm: 7.1,
        dmgShare: 19.6,
        gd15: 760,
        killPart: 79,
        visionPerMin: 1.56,
        pool: [
          { champId: 'skarner', games: 10, winRate: 80, kda: 6.2, csPerMin: 6.8, gd15: 820, comfort: 'signature' },
          { champId: 'zyra', games: 8, winRate: 88, kda: 6.8, csPerMin: 7.9, gd15: 940, comfort: 'signature' },
          { champId: 'vi', games: 7, winRate: 71, kda: 5.1, csPerMin: 6.6, gd15: 540, comfort: 'meta' },
          { champId: 'sejuani', games: 6, winRate: 67, kda: 4.9, csPerMin: 6.3, gd15: 410, comfort: 'meta' },
          { champId: 'maokai', games: 6, winRate: 67, kda: 5.4, csPerMin: 6.2, gd15: 380, comfort: 'meta' },
          { champId: 'nidalee', games: 4, winRate: 75, kda: 5.9, csPerMin: 7.6, gd15: 890, comfort: 'pocket' }
        ]
      },
      {
        id: 'fly-mid',
        handle: 'Quad',
        role: 'MID',
        nationality: 'KR',
        kda: 5.4,
        csm: 9.4,
        dmgShare: 27.5,
        gd15: 470,
        killPart: 73,
        visionPerMin: 1.24,
        pool: [
          { champId: 'ori', games: 10, winRate: 80, kda: 6.0, csPerMin: 9.6, gd15: 520, comfort: 'signature' },
          { champId: 'yone', games: 8, winRate: 75, kda: 5.5, csPerMin: 9.5, gd15: 440, comfort: 'signature' },
          { champId: 'azir', games: 7, winRate: 71, kda: 5.2, csPerMin: 9.7, gd15: 390, comfort: 'meta' },
          { champId: 'taliyah', games: 6, winRate: 67, kda: 5.1, csPerMin: 9.1, gd15: 350, comfort: 'meta' },
          { champId: 'corki', games: 5, winRate: 60, kda: 4.7, csPerMin: 9.3, gd15: 290, comfort: 'meta' }
        ]
      },
      {
        id: 'fly-adc',
        handle: 'Massu',
        role: 'ADC',
        nationality: 'CA',
        kda: 6.1,
        csm: 9.8,
        dmgShare: 25.4,
        gd15: 490,
        killPart: 71,
        visionPerMin: 1.12,
        pool: [
          { champId: 'kaisa', games: 10, winRate: 80, kda: 6.7, csPerMin: 9.9, gd15: 550, comfort: 'signature' },
          { champId: 'kalista', games: 8, winRate: 75, kda: 5.9, csPerMin: 9.5, gd15: 670, comfort: 'signature' },
          { champId: 'varus', games: 7, winRate: 71, kda: 5.8, csPerMin: 9.6, gd15: 440, comfort: 'meta' },
          { champId: 'jinx', games: 6, winRate: 67, kda: 6.2, csPerMin: 10.2, gd15: 210, comfort: 'meta' },
          { champId: 'xayah', games: 5, winRate: 80, kda: 6.5, csPerMin: 9.8, gd15: 320, comfort: 'pocket' }
        ]
      },
      {
        id: 'fly-sup',
        handle: 'Busio',
        role: 'SUP',
        nationality: 'US',
        kda: 4.7,
        csm: 1.3,
        dmgShare: 5.1,
        gd15: 210,
        killPart: 78,
        visionPerMin: 3.32,
        pool: [
          { champId: 'renata', games: 9, winRate: 78, kda: 5.4, csPerMin: 1.3, gd15: 220, comfort: 'signature' },
          { champId: 'rell', games: 8, winRate: 75, kda: 4.8, csPerMin: 1.2, gd15: 190, comfort: 'signature' },
          { champId: 'rakan', games: 7, winRate: 71, kda: 5.0, csPerMin: 1.3, gd15: 240, comfort: 'meta' },
          { champId: 'braum', games: 5, winRate: 60, kda: 4.3, csPerMin: 1.2, gd15: 130, comfort: 'meta' },
          { champId: 'neeko', games: 4, winRate: 75, kda: 4.9, csPerMin: 1.5, gd15: 280, comfort: 'pocket' }
        ]
      }
    ],
    macro: {
      gamesPlayed: 40,
      overallWr: 70.0,
      blueWr: 75.0,
      redWr: 65.0,
      avgDurationMin: 31.4,
      gd15: 1620,
      firstBloodRate: 58,
      firstTowerRate: 65,
      sixGrubRate: 72,
      firstDrakeRate: 68,
      heraldRate: 70,
      atakhanRate: 67,
      baronRate: 73,
      earlyWr: 66,
      midWr: 75,
      lateWr: 68,
      goldCurve: [0, 260, 950, 1620, 2680, 3850, 4720, 5210],
      earlyPath: [
        { x: 74, y: 26, time: '1:30', label: { en: 'Top Buff Full Clear', zh: '上半区全清开野' } },
        { x: 64, y: 38, time: '2:18', label: { en: 'Raptors -> Krugs', zh: '极速六组刷野' } },
        { x: 74, y: 66, time: '3:02', label: { en: 'Bot Quadrant Full', zh: '3:02刷完下半区' } },
        { x: 63, y: 71, time: '3:22', label: { en: 'Bot Crab & Reset', zh: '控下河蟹回城' } },
        { x: 82, y: 80, time: '4:15', label: { en: 'Bot Dive Setup', zh: '4分钟四包二下路' } }
      ],
      gankZones: [
        { lane: 'TOP', x: 20, y: 18, pct: 24, successRate: 62 },
        { lane: 'MID', x: 49, y: 49, pct: 28, successRate: 68 },
        { lane: 'BOT', x: 80, y: 82, pct: 48, successRate: 76 }
      ],
      wardHotspots: [
        { x: 66, y: 68, intensity: 0.95, type: 'control', label: { en: 'Drake River Dominance', zh: '小龙河道绝对真眼' } },
        { x: 44, y: 62, intensity: 0.88, type: 'deep', label: { en: 'Blue-Side Bot Jungle', zh: '入侵敌方下半野区眼' } },
        { x: 35, y: 30, intensity: 0.82, type: 'control', label: { en: '6-Grub Setup Ward', zh: '六巢虫前置视野' } },
        { x: 74, y: 52, intensity: 0.74, type: 'stealth', label: { en: 'Bot Tri-Brush Cover', zh: '下路三角草防反蹲' } }
      ]
    },
    recentMatches: [
      {
        id: 'FLY-M1',
        date: '2026-12-16',
        tournament: 'LTA North Split',
        opponentTag: 'TL',
        side: 'red',
        win: true,
        durationMin: 32,
        kills: 16,
        deaths: 9,
        gd15: 1820,
        grubs: 5,
        drakes: 4,
        barons: 2,
        picks: ['rumble', 'zyra', 'ori', 'kaisa', 'renata'],
        oppPicks: ['ksante', 'vi', 'azir', 'varus', 'nautilus'],
        source: 'CURATED'
      },
      {
        id: 'FLY-M2',
        date: '2026-12-12',
        tournament: 'LTA North Split',
        opponentTag: 'C9',
        side: 'blue',
        win: true,
        durationMin: 34,
        kills: 16,
        deaths: 11,
        gd15: 820,
        grubs: 4,
        drakes: 3,
        barons: 1,
        picks: ['rumble', 'skarner', 'yone', 'kalista', 'renata'],
        oppPicks: ['gnar', 'wukong', 'ori', 'ezreal', 'nautilus'],
        source: 'CURATED'
      }
    ]
  },

  {
    id: 'tl',
    name: 'Team Liquid Honda',
    tag: 'TL',
    region: 'LTA',
    accent: '#3B82F6',
    playstyle: { en: 'Structured Lane Swaps & Front-to-Back Macro', zh: '极致换线运营与标准前后排团战' },
    identitySummary: {
      en: 'Textbook lane-swap execution and early tower dives through Impact + CoreJJ vision synchronization. Weakest when forced into chaotic Game 4-5 Fearless skirmishes.',
      zh: '依靠 Impact 抗压与 CoreJJ 视野联动打出教科书级换线推塔节奏；但一旦被拖入全局 BP 第 4-5 局高变数小规模乱战，英雄池承压明显。'
    },
    roster: [
      {
        id: 'tl-top',
        handle: 'Impact',
        role: 'TOP',
        nationality: 'KR',
        kda: 4.5,
        csm: 8.3,
        dmgShare: 20.1,
        gd15: 190,
        killPart: 68,
        visionPerMin: 1.28,
        pool: [
          { champId: 'ksante', games: 12, winRate: 75, kda: 5.1, csPerMin: 8.3, gd15: 290, comfort: 'signature' },
          { champId: 'renekton', games: 9, winRate: 67, kda: 4.3, csPerMin: 8.4, gd15: 310, comfort: 'signature' },
          { champId: 'ornn', games: 8, winRate: 75, kda: 5.3, csPerMin: 7.9, gd15: 120, comfort: 'signature' },
          { champId: 'gnar', games: 6, winRate: 67, kda: 4.2, csPerMin: 8.5, gd15: 210, comfort: 'meta' },
          { champId: 'rumble', games: 4, winRate: 50, kda: 3.4, csPerMin: 8.1, gd15: 80, comfort: 'meta' }
        ]
      },
      {
        id: 'tl-jgl',
        handle: 'UmTi',
        role: 'JGL',
        nationality: 'KR',
        kda: 4.1,
        csm: 5.9,
        dmgShare: 14.8,
        gd15: 220,
        killPart: 78,
        visionPerMin: 1.64,
        pool: [
          { champId: 'sejuani', games: 11, winRate: 73, kda: 4.8, csPerMin: 5.8, gd15: 260, comfort: 'signature' },
          { champId: 'maokai', games: 9, winRate: 67, kda: 4.6, csPerMin: 5.9, gd15: 210, comfort: 'signature' },
          { champId: 'vi', games: 7, winRate: 57, kda: 3.9, csPerMin: 6.0, gd15: 180, comfort: 'meta' },
          { champId: 'skarner', games: 6, winRate: 67, kda: 4.5, csPerMin: 6.1, gd15: 290, comfort: 'meta' },
          { champId: 'jarvan', games: 4, winRate: 50, kda: 3.5, csPerMin: 5.7, gd15: 90, comfort: 'pocket' }
        ]
      },
      {
        id: 'tl-mid',
        handle: 'APA',
        role: 'MID',
        nationality: 'US',
        kda: 4.4,
        csm: 9.1,
        dmgShare: 29.2,
        gd15: 390,
        killPart: 70,
        visionPerMin: 1.09,
        pool: [
          { champId: 'taliyah', games: 10, winRate: 80, kda: 5.2, csPerMin: 9.2, gd15: 540, comfort: 'signature' },
          { champId: 'corki', games: 9, winRate: 67, kda: 4.8, csPerMin: 9.4, gd15: 420, comfort: 'signature' },
          { champId: 'aurora', games: 6, winRate: 67, kda: 4.6, csPerMin: 8.9, gd15: 310, comfort: 'meta' },
          { champId: 'syndra', games: 5, winRate: 60, kda: 4.5, csPerMin: 9.0, gd15: 280, comfort: 'meta' },
          { champId: 'neeko', games: 4, winRate: 75, kda: 4.9, csPerMin: 8.7, gd15: 360, comfort: 'pocket' }
        ]
      },
      {
        id: 'tl-adc',
        handle: 'Yeon',
        role: 'ADC',
        nationality: 'US',
        kda: 5.9,
        csm: 9.9,
        dmgShare: 29.5,
        gd15: 610,
        killPart: 74,
        visionPerMin: 1.18,
        pool: [
          { champId: 'kalista', games: 10, winRate: 80, kda: 6.4, csPerMin: 9.8, gd15: 780, comfort: 'signature' },
          { champId: 'varus', games: 9, winRate: 78, kda: 6.1, csPerMin: 9.9, gd15: 640, comfort: 'signature' },
          { champId: 'ashe', games: 7, winRate: 71, kda: 5.7, csPerMin: 9.5, gd15: 520, comfort: 'meta' },
          { champId: 'ezreal', games: 6, winRate: 67, kda: 5.8, csPerMin: 9.8, gd15: 440, comfort: 'meta' },
          { champId: 'jinx', games: 5, winRate: 60, kda: 5.5, csPerMin: 10.3, gd15: 310, comfort: 'meta' }
        ]
      },
      {
        id: 'tl-sup',
        handle: 'CoreJJ',
        role: 'SUP',
        nationality: 'KR',
        kda: 4.6,
        csm: 1.4,
        dmgShare: 6.4,
        gd15: 240,
        killPart: 81,
        visionPerMin: 3.55,
        pool: [
          { champId: 'rell', games: 9, winRate: 78, kda: 5.1, csPerMin: 1.4, gd15: 280, comfort: 'signature' },
          { champId: 'rakan', games: 8, winRate: 75, kda: 5.3, csPerMin: 1.3, gd15: 250, comfort: 'signature' },
          { champId: 'alistar', games: 7, winRate: 71, kda: 4.5, csPerMin: 1.3, gd15: 220, comfort: 'meta' },
          { champId: 'leona', games: 6, winRate: 67, kda: 4.2, csPerMin: 1.3, gd15: 190, comfort: 'meta' },
          { champId: 'tahm', games: 5, winRate: 60, kda: 4.8, csPerMin: 1.4, gd15: 180, comfort: 'pocket' }
        ]
      }
    ],
    macro: {
      gamesPlayed: 36,
      overallWr: 63.9,
      blueWr: 72.2,
      redWr: 55.6,
      avgDurationMin: 32.1,
      gd15: 1120,
      firstBloodRate: 54,
      firstTowerRate: 74,
      sixGrubRate: 69,
      firstDrakeRate: 52,
      heraldRate: 67,
      atakhanRate: 58,
      baronRate: 64,
      earlyWr: 68,
      midWr: 64,
      lateWr: 57,
      goldCurve: [0, 390, 920, 1120, 1740, 2410, 2950, 3120],
      earlyPath: [
        { x: 28, y: 72, time: '1:30', label: { en: 'Bot Buff Tank Clear', zh: '工具人下半开野' } },
        { x: 24, y: 40, time: '2:45', label: { en: '3-Camp Lane Swap Cover', zh: '三组直奔换线保塔' } },
        { x: 18, y: 20, time: '3:15', label: { en: '3v1 Top Dive Setup', zh: '三人越上路强拿一血塔镀层' } },
        { x: 37, y: 29, time: '6:00', label: { en: '6-Grub Lock', zh: '六分钟控满六虫' } }
      ],
      gankZones: [
        { lane: 'TOP', x: 20, y: 18, pct: 44, successRate: 74 },
        { lane: 'MID', x: 49, y: 49, pct: 24, successRate: 58 },
        { lane: 'BOT', x: 80, y: 82, pct: 32, successRate: 67 }
      ],
      wardHotspots: [
        { x: 33, y: 26, intensity: 0.96, type: 'control', label: { en: 'Top-Side Swap Vision', zh: '换线期上半区真眼网' } },
        { x: 47, y: 44, intensity: 0.86, type: 'control', label: { en: 'Mid River Pixel', zh: '中河道核心真眼' } },
        { x: 64, y: 65, intensity: 0.75, type: 'stealth', label: { en: 'Drake Approach Ward', zh: '小龙逼团眼位' } }
      ]
    },
    recentMatches: [
      {
        id: 'TL-M1',
        date: '2026-12-15',
        tournament: 'LTA North Split',
        opponentTag: 'C9',
        side: 'red',
        win: false,
        durationMin: 28,
        kills: 8,
        deaths: 19,
        gd15: -2150,
        grubs: 0,
        drakes: 1,
        barons: 0,
        picks: ['ksante', 'sejuani', 'azir', 'kaisa', 'rakan'],
        oppPicks: ['ambessa', 'vi', 'aurora', 'varus', 'rell'],
        source: 'CURATED'
      }
    ]
  },

  {
    id: 't1',
    name: 'T1',
    tag: 'T1',
    region: 'LCK',
    accent: '#E11D48',
    playstyle: { en: 'Hyper-Aggressive Bot Prio & Clutch Baron Flips', zh: '下路绝对线权与窒息大龙团战拉扯' },
    identitySummary: {
      en: 'Dominates Bot-lane push priority into early Drake stacking and Baron vision traps. Exceptional Fearless Bo5 resilience driven by Faker + Keria champion ocean.',
      zh: '以极致双人组线权辐射野区与龙魂节奏，大龙视野陷阱与残局操作冠绝全球；Faker 与 Keria 的超深英雄海使其在全局 BP BO5 后半程极具统治力。'
    },
    roster: [
      {
        id: 't1-top',
        handle: 'Doran',
        role: 'TOP',
        nationality: 'KR',
        kda: 4.3,
        csm: 8.6,
        dmgShare: 22.8,
        gd15: 440,
        killPart: 66,
        visionPerMin: 1.16,
        pool: [
          { champId: 'ambessa', games: 9, winRate: 78, kda: 4.9, csPerMin: 8.8, gd15: 590, comfort: 'signature' },
          { champId: 'ksante', games: 10, winRate: 70, kda: 4.7, csPerMin: 8.5, gd15: 380, comfort: 'signature' },
          { champId: 'gnar', games: 8, winRate: 75, kda: 4.8, csPerMin: 8.7, gd15: 460, comfort: 'signature' },
          { champId: 'rumble', games: 7, winRate: 71, kda: 4.4, csPerMin: 8.4, gd15: 520, comfort: 'meta' },
          { champId: 'jax', games: 6, winRate: 67, kda: 4.1, csPerMin: 9.0, gd15: 340, comfort: 'meta' },
          { champId: 'camille', games: 5, winRate: 80, kda: 5.0, csPerMin: 8.6, gd15: 410, comfort: 'pocket' }
        ]
      },
      {
        id: 't1-jgl',
        handle: 'Oner',
        role: 'JGL',
        nationality: 'KR',
        kda: 5.2,
        csm: 6.5,
        dmgShare: 17.9,
        gd15: 580,
        killPart: 77,
        visionPerMin: 1.54,
        pool: [
          { champId: 'vi', games: 11, winRate: 82, kda: 5.8, csPerMin: 6.3, gd15: 620, comfort: 'signature' },
          { champId: 'wukong', games: 9, winRate: 78, kda: 5.5, csPerMin: 6.4, gd15: 590, comfort: 'signature' },
          { champId: 'leesin', games: 8, winRate: 88, kda: 6.3, csPerMin: 6.2, gd15: 740, comfort: 'signature' },
          { champId: 'skarner', games: 8, winRate: 75, kda: 5.4, csPerMin: 6.5, gd15: 490, comfort: 'meta' },
          { champId: 'viego', games: 6, winRate: 67, kda: 5.0, csPerMin: 6.9, gd15: 430, comfort: 'meta' },
          { champId: 'sejuani', games: 6, winRate: 67, kda: 4.8, csPerMin: 6.1, gd15: 320, comfort: 'meta' }
        ]
      },
      {
        id: 't1-mid',
        handle: 'Faker',
        role: 'MID',
        nationality: 'KR',
        kda: 5.4,
        csm: 9.1,
        dmgShare: 26.2,
        gd15: 390,
        killPart: 75,
        visionPerMin: 1.32,
        pool: [
          { champId: 'azir', games: 12, winRate: 83, kda: 6.1, csPerMin: 9.4, gd15: 490, comfort: 'signature' },
          { champId: 'galio', games: 9, winRate: 89, kda: 6.5, csPerMin: 8.6, gd15: 310, comfort: 'signature' },
          { champId: 'sylas', games: 8, winRate: 88, kda: 5.9, csPerMin: 8.9, gd15: 420, comfort: 'signature' },
          { champId: 'ori', games: 9, winRate: 78, kda: 5.7, csPerMin: 9.3, gd15: 390, comfort: 'meta' },
          { champId: 'ahri', games: 8, winRate: 75, kda: 5.6, csPerMin: 9.0, gd15: 360, comfort: 'meta' },
          { champId: 'aurora', games: 7, winRate: 71, kda: 5.4, csPerMin: 9.2, gd15: 440, comfort: 'meta' },
          { champId: 'taliyah', games: 6, winRate: 67, kda: 5.1, csPerMin: 9.1, gd15: 320, comfort: 'meta' }
        ]
      },
      {
        id: 't1-adc',
        handle: 'Gumayusi',
        role: 'ADC',
        nationality: 'KR',
        kda: 6.2,
        csm: 10.0,
        dmgShare: 26.8,
        gd15: 690,
        killPart: 72,
        visionPerMin: 1.24,
        pool: [
          { champId: 'varus', games: 11, winRate: 82, kda: 6.6, csPerMin: 10.0, gd15: 820, comfort: 'signature' },
          { champId: 'kalista', games: 9, winRate: 78, kda: 6.2, csPerMin: 9.7, gd15: 760, comfort: 'signature' },
          { champId: 'xayah', games: 8, winRate: 88, kda: 7.1, csPerMin: 10.1, gd15: 640, comfort: 'signature' },
          { champId: 'ashe', games: 7, winRate: 71, kda: 6.0, csPerMin: 9.6, gd15: 590, comfort: 'meta' },
          { champId: 'jhin', games: 6, winRate: 67, kda: 6.3, csPerMin: 9.5, gd15: 510, comfort: 'meta' },
          { champId: 'jinx', games: 5, winRate: 80, kda: 6.8, csPerMin: 10.4, gd15: 440, comfort: 'pocket' }
        ]
      },
      {
        id: 't1-sup',
        handle: 'Keria',
        role: 'SUP',
        nationality: 'KR',
        kda: 5.4,
        csm: 1.5,
        dmgShare: 6.3,
        gd15: 350,
        killPart: 82,
        visionPerMin: 3.62,
        pool: [
          { champId: 'renata', games: 10, winRate: 90, kda: 6.4, csPerMin: 1.5, gd15: 390, comfort: 'signature' },
          { champId: 'rakan', games: 9, winRate: 78, kda: 5.8, csPerMin: 1.4, gd15: 310, comfort: 'signature' },
          { champId: 'neeko', games: 7, winRate: 86, kda: 5.9, csPerMin: 1.7, gd15: 460, comfort: 'signature' },
          { champId: 'braum', games: 7, winRate: 71, kda: 5.2, csPerMin: 1.3, gd15: 280, comfort: 'meta' },
          { champId: 'karma', games: 6, winRate: 83, kda: 5.7, csPerMin: 1.6, gd15: 490, comfort: 'pocket' },
          { champId: 'rell', games: 6, winRate: 67, kda: 4.9, csPerMin: 1.3, gd15: 260, comfort: 'meta' },
          { champId: 'tahm', games: 5, winRate: 80, kda: 5.5, csPerMin: 1.4, gd15: 300, comfort: 'pocket' }
        ]
      }
    ],
    macro: {
      gamesPlayed: 44,
      overallWr: 75.0,
      blueWr: 78.3,
      redWr: 71.4,
      avgDurationMin: 29.2,
      gd15: 1940,
      firstBloodRate: 68,
      firstTowerRate: 75,
      sixGrubRate: 71,
      firstDrakeRate: 73,
      heraldRate: 70,
      atakhanRate: 74,
      baronRate: 79,
      earlyWr: 79,
      midWr: 76,
      lateWr: 69,
      goldCurve: [0, 480, 1210, 1940, 3150, 4620, 5680, 6240],
      earlyPath: [
        { x: 26, y: 34, time: '1:30', label: { en: 'Top-to-Bot Pathing', zh: '由上往下刷野控下路' } },
        { x: 28, y: 68, time: '2:55', label: { en: 'Bot Quadrant Clear', zh: '快速清完下半野区' } },
        { x: 64, y: 74, time: '3:20', label: { en: 'Bot River Push + Dive', zh: '配合下路线权强越一塔' } },
        { x: 52, y: 50, time: '5:10', label: { en: 'Mid-Sup Roam to Grubs', zh: '中辅联动转上半巢虫' } }
      ],
      gankZones: [
        { lane: 'TOP', x: 20, y: 18, pct: 22, successRate: 68 },
        { lane: 'MID', x: 49, y: 49, pct: 33, successRate: 76 },
        { lane: 'BOT', x: 80, y: 82, pct: 45, successRate: 81 }
      ],
      wardHotspots: [
        { x: 42, y: 34, intensity: 0.96, type: 'control', label: { en: 'Baron Bait Trap Zone', zh: '大龙坑经典埋伏真眼' } },
        { x: 68, y: 70, intensity: 0.92, type: 'control', label: { en: 'Drake Stack Control', zh: '听牌龙视野封锁' } },
        { x: 56, y: 44, intensity: 0.84, type: 'deep', label: { en: 'Mid-Jungle Choke', zh: '中路F6出口深眼' } }
      ]
    },
    recentMatches: [
      {
        id: 'T1-M1',
        date: '2026-12-17',
        tournament: 'LCK Cup Playoffs',
        opponentTag: 'GEN',
        side: 'red',
        win: true,
        durationMin: 31,
        kills: 18,
        deaths: 12,
        gd15: 1420,
        grubs: 4,
        drakes: 4,
        barons: 2,
        picks: ['gnar', 'vi', 'sylas', 'xayah', 'renata'],
        oppPicks: ['ksante', 'skarner', 'yone', 'kaisa', 'rell'],
        source: 'CURATED'
      }
    ]
  },

  {
    id: 'geng',
    name: 'Gen.G Esports',
    tag: 'GEN',
    region: 'LCK',
    accent: '#EAB308',
    playstyle: { en: 'Chovy Lane Suffocation & Late-Game Scaling Chokehold', zh: '中路无解对线压制与大核运营绞杀' },
    identitySummary: {
      en: 'Near-flawless lane CS efficiency and zero-mistake macro trading. Scales effortlessly past 25 minutes with Canyon tempo flexibility and Chovy sidelane pressure.',
      zh: '近乎零失误的对线补刀效率与资源置换，25 分钟后大核阵容胜率恐怖；Canyon 野区控图与 Chovy 边线带线压力令对手窒息。'
    },
    roster: [
      {
        id: 'gen-top',
        handle: 'Kiin',
        role: 'TOP',
        nationality: 'KR',
        kda: 5.3,
        csm: 9.0,
        dmgShare: 23.6,
        gd15: 680,
        killPart: 67,
        visionPerMin: 1.21,
        pool: [
          { champId: 'ksante', games: 12, winRate: 83, kda: 6.1, csPerMin: 9.0, gd15: 740, comfort: 'signature' },
          { champId: 'rumble', games: 9, winRate: 78, kda: 5.4, csPerMin: 8.8, gd15: 690, comfort: 'signature' },
          { champId: 'jayce', games: 8, winRate: 75, kda: 5.2, csPerMin: 9.2, gd15: 810, comfort: 'signature' },
          { champId: 'ambessa', games: 7, winRate: 71, kda: 5.0, csPerMin: 8.9, gd15: 560, comfort: 'meta' },
          { champId: 'jax', games: 6, winRate: 83, kda: 5.6, csPerMin: 9.4, gd15: 620, comfort: 'meta' },
          { champId: 'ornn', games: 5, winRate: 80, kda: 5.8, csPerMin: 8.4, gd15: 340, comfort: 'pocket' }
        ]
      },
      {
        id: 'gen-jgl',
        handle: 'Canyon',
        role: 'JGL',
        nationality: 'KR',
        kda: 5.8,
        csm: 7.2,
        dmgShare: 18.8,
        gd15: 720,
        killPart: 76,
        visionPerMin: 1.52,
        pool: [
          { champId: 'nidalee', games: 9, winRate: 89, kda: 7.1, csPerMin: 7.8, gd15: 1020, comfort: 'signature' },
          { champId: 'skarner', games: 10, winRate: 80, kda: 6.2, csPerMin: 6.8, gd15: 680, comfort: 'signature' },
          { champId: 'zyra', games: 8, winRate: 75, kda: 5.9, csPerMin: 7.9, gd15: 850, comfort: 'signature' },
          { champId: 'sejuani', games: 7, winRate: 71, kda: 5.4, csPerMin: 6.5, gd15: 440, comfort: 'meta' },
          { champId: 'viego', games: 6, winRate: 83, kda: 6.0, csPerMin: 7.3, gd15: 610, comfort: 'meta' },
          { champId: 'leesin', games: 5, winRate: 80, kda: 5.7, csPerMin: 6.7, gd15: 590, comfort: 'pocket' }
        ]
      },
      {
        id: 'gen-mid',
        handle: 'Chovy',
        role: 'MID',
        nationality: 'KR',
        kda: 7.2,
        csm: 10.6,
        dmgShare: 29.1,
        gd15: 940,
        killPart: 73,
        visionPerMin: 1.28,
        pool: [
          { champId: 'yone', games: 10, winRate: 90, kda: 7.8, csPerMin: 10.8, gd15: 1050, comfort: 'signature' },
          { champId: 'azir', games: 11, winRate: 82, kda: 7.4, csPerMin: 10.7, gd15: 920, comfort: 'signature' },
          { champId: 'corki', games: 9, winRate: 78, kda: 7.1, csPerMin: 10.5, gd15: 880, comfort: 'signature' },
          { champId: 'aurora', games: 8, winRate: 88, kda: 7.6, csPerMin: 10.2, gd15: 890, comfort: 'signature' },
          { champId: 'ori', games: 7, winRate: 71, kda: 6.8, csPerMin: 10.4, gd15: 760, comfort: 'meta' },
          { champId: 'ahri', games: 6, winRate: 83, kda: 7.0, csPerMin: 9.9, gd15: 720, comfort: 'meta' }
        ]
      },
      {
        id: 'gen-adc',
        handle: 'Ruler',
        role: 'ADC',
        nationality: 'KR',
        kda: 6.9,
        csm: 10.4,
        dmgShare: 24.4,
        gd15: 620,
        killPart: 71,
        visionPerMin: 1.18,
        pool: [
          { champId: 'kaisa', games: 10, winRate: 80, kda: 7.2, csPerMin: 10.4, gd15: 680, comfort: 'signature' },
          { champId: 'ezreal', games: 9, winRate: 78, kda: 7.5, csPerMin: 10.2, gd15: 610, comfort: 'signature' },
          { champId: 'jinx', games: 8, winRate: 88, kda: 7.8, csPerMin: 10.8, gd15: 540, comfort: 'signature' },
          { champId: 'varus', games: 7, winRate: 71, kda: 6.4, csPerMin: 10.1, gd15: 590, comfort: 'meta' },
          { champId: 'xayah', games: 6, winRate: 83, kda: 6.9, csPerMin: 10.3, gd15: 520, comfort: 'meta' }
        ]
      },
      {
        id: 'gen-sup',
        handle: 'Duro',
        role: 'SUP',
        nationality: 'KR',
        kda: 5.1,
        csm: 1.3,
        dmgShare: 4.1,
        gd15: 250,
        killPart: 78,
        visionPerMin: 3.44,
        pool: [
          { champId: 'rell', games: 10, winRate: 80, kda: 5.6, csPerMin: 1.3, gd15: 270, comfort: 'signature' },
          { champId: 'alistar', games: 8, winRate: 75, kda: 5.2, csPerMin: 1.3, gd15: 240, comfort: 'signature' },
          { champId: 'braum', games: 7, winRate: 86, kda: 5.8, csPerMin: 1.2, gd15: 260, comfort: 'meta' },
          { champId: 'nautilus', games: 6, winRate: 67, kda: 4.6, csPerMin: 1.2, gd15: 200, comfort: 'meta' },
          { champId: 'lulu', games: 5, winRate: 80, kda: 5.9, csPerMin: 1.3, gd15: 230, comfort: 'pocket' }
        ]
      }
    ],
    macro: {
      gamesPlayed: 42,
      overallWr: 78.6,
      blueWr: 81.0,
      redWr: 76.2,
      avgDurationMin: 31.8,
      gd15: 2180,
      firstBloodRate: 61,
      firstTowerRate: 76,
      sixGrubRate: 74,
      firstDrakeRate: 76,
      heraldRate: 74,
      atakhanRate: 78,
      baronRate: 81,
      earlyWr: 72,
      midWr: 80,
      lateWr: 84,
      goldCurve: [0, 420, 1280, 2180, 3540, 5120, 6450, 7420],
      earlyPath: [
        { x: 74, y: 26, time: '1:30', label: { en: 'Full Efficient Clear', zh: '全清效率开野' } },
        { x: 54, y: 46, time: '3:12', label: { en: 'Mid Prio Sync', zh: '衔接Chovy中路线权' } },
        { x: 64, y: 66, time: '5:05', label: { en: 'On-Spawn First Drake', zh: '5:05准点速刷首龙' } },
        { x: 36, y: 31, time: '6:15', label: { en: 'Cross-Map Grub Trade', zh: '精密资源置换控巢虫' } }
      ],
      gankZones: [
        { lane: 'TOP', x: 20, y: 18, pct: 34, successRate: 75 },
        { lane: 'MID', x: 49, y: 49, pct: 38, successRate: 80 },
        { lane: 'BOT', x: 80, y: 82, pct: 28, successRate: 74 }
      ],
      wardHotspots: [
        { x: 50, y: 46, intensity: 0.96, type: 'control', label: { en: 'Mid-Axis Vision Wall', zh: '中路轴心密不透风真眼' } },
        { x: 64, y: 66, intensity: 0.91, type: 'control', label: { en: 'Drake Pit Zone', zh: '小龙坑控图眼' } },
        { x: 36, y: 32, intensity: 0.89, type: 'deep', label: { en: 'Baron / Grub Choke', zh: '上半河道十字路口眼' } }
      ]
    },
    recentMatches: [
      {
        id: 'GEN-M1',
        date: '2026-12-16',
        tournament: 'LCK Cup Playoffs',
        opponentTag: 'BLG',
        side: 'blue',
        win: true,
        durationMin: 33,
        kills: 15,
        deaths: 7,
        gd15: 2450,
        grubs: 5,
        drakes: 4,
        barons: 2,
        picks: ['ksante', 'nidalee', 'yone', 'jinx', 'braum'],
        oppPicks: ['jax', 'wukong', 'ahri', 'kaisa', 'rakan'],
        source: 'CURATED'
      }
    ]
  },

  {
    id: 'blg',
    name: 'Bilibili Gaming',
    tag: 'BLG',
    region: 'LPL',
    accent: '#EC4899',
    playstyle: { en: 'Relentless Sidelane Carry Pressure & Dive Teamfights', zh: '边路大核单带碾压与极限冲阵团战' },
    identitySummary: {
      en: 'Punishes passive early games via Bin sidelane dominance and Knight + ON relentless multi-angle engages. Highest kill-per-minute tempo among top contenders.',
      zh: '以 Bin 边路单带压制与 Knight/ON 多角度强开惩罚一切偏慢运营体系，场均击杀节奏与越塔频率全赛区拉满。'
    },
    roster: [
      {
        id: 'blg-top',
        handle: 'Bin',
        role: 'TOP',
        nationality: 'CN',
        kda: 4.8,
        csm: 9.2,
        dmgShare: 26.8,
        gd15: 840,
        killPart: 65,
        visionPerMin: 1.04,
        pool: [
          { champId: 'jax', games: 12, winRate: 83, kda: 5.5, csPerMin: 9.6, gd15: 980, comfort: 'signature' },
          { champId: 'ambessa', games: 9, winRate: 89, kda: 5.9, csPerMin: 9.2, gd15: 920, comfort: 'signature' },
          { champId: 'camille', games: 8, winRate: 75, kda: 5.1, csPerMin: 9.1, gd15: 760, comfort: 'signature' },
          { champId: 'rumble', games: 8, winRate: 75, kda: 4.7, csPerMin: 8.8, gd15: 790, comfort: 'meta' },
          { champId: 'gnar', games: 7, winRate: 71, kda: 4.6, csPerMin: 9.0, gd15: 620, comfort: 'meta' },
          { champId: 'renekton', games: 6, winRate: 67, kda: 4.4, csPerMin: 8.9, gd15: 640, comfort: 'meta' }
        ]
      },
      {
        id: 'blg-jgl',
        handle: 'Wei',
        role: 'JGL',
        nationality: 'CN',
        kda: 4.9,
        csm: 6.3,
        dmgShare: 16.5,
        gd15: 460,
        killPart: 79,
        visionPerMin: 1.48,
        pool: [
          { champId: 'wukong', games: 10, winRate: 80, kda: 5.6, csPerMin: 6.4, gd15: 520, comfort: 'signature' },
          { champId: 'vi', games: 9, winRate: 78, kda: 5.2, csPerMin: 6.2, gd15: 480, comfort: 'signature' },
          { champId: 'skarner', games: 8, winRate: 75, kda: 5.4, csPerMin: 6.4, gd15: 440, comfort: 'meta' },
          { champId: 'sejuani', games: 7, winRate: 71, kda: 4.9, csPerMin: 6.0, gd15: 360, comfort: 'meta' },
          { champId: 'jarvan', games: 6, winRate: 67, kda: 4.7, csPerMin: 6.1, gd15: 410, comfort: 'pocket' }
        ]
      },
      {
        id: 'blg-mid',
        handle: 'Knight',
        role: 'MID',
        nationality: 'CN',
        kda: 6.4,
        csm: 9.7,
        dmgShare: 27.6,
        gd15: 710,
        killPart: 75,
        visionPerMin: 1.15,
        pool: [
          { champId: 'ahri', games: 11, winRate: 82, kda: 7.0, csPerMin: 9.5, gd15: 760, comfort: 'signature' },
          { champId: 'aurora', games: 9, winRate: 89, kda: 7.4, csPerMin: 9.6, gd15: 840, comfort: 'signature' },
          { champId: 'sylas', games: 9, winRate: 78, kda: 6.2, csPerMin: 9.3, gd15: 680, comfort: 'signature' },
          { champId: 'syndra', games: 8, winRate: 75, kda: 6.6, csPerMin: 9.8, gd15: 790, comfort: 'signature' },
          { champId: 'ori', games: 7, winRate: 71, kda: 6.1, csPerMin: 9.9, gd15: 620, comfort: 'meta' },
          { champId: 'yone', games: 6, winRate: 67, kda: 5.8, csPerMin: 9.8, gd15: 540, comfort: 'meta' }
        ]
      },
      {
        id: 'blg-adc',
        handle: 'Elk',
        role: 'ADC',
        nationality: 'CN',
        kda: 5.9,
        csm: 9.9,
        dmgShare: 24.5,
        gd15: 560,
        killPart: 73,
        visionPerMin: 1.14,
        pool: [
          { champId: 'kaisa', games: 11, winRate: 82, kda: 6.5, csPerMin: 10.0, gd15: 640, comfort: 'signature' },
          { champId: 'kalista', games: 9, winRate: 78, kda: 6.0, csPerMin: 9.7, gd15: 720, comfort: 'signature' },
          { champId: 'ezreal', games: 8, winRate: 75, kda: 6.2, csPerMin: 9.9, gd15: 580, comfort: 'meta' },
          { champId: 'varus', games: 7, winRate: 71, kda: 5.8, csPerMin: 9.8, gd15: 510, comfort: 'meta' },
          { champId: 'missfortune', games: 5, winRate: 80, kda: 6.4, csPerMin: 9.6, gd15: 490, comfort: 'pocket' }
        ]
      },
      {
        id: 'blg-sup',
        handle: 'ON',
        role: 'SUP',
        nationality: 'CN',
        kda: 4.5,
        csm: 1.3,
        dmgShare: 4.6,
        gd15: 220,
        killPart: 80,
        visionPerMin: 3.25,
        pool: [
          { champId: 'rakan', games: 11, winRate: 82, kda: 5.4, csPerMin: 1.3, gd15: 280, comfort: 'signature' },
          { champId: 'rell', games: 9, winRate: 78, kda: 4.8, csPerMin: 1.3, gd15: 240, comfort: 'signature' },
          { champId: 'nautilus', games: 8, winRate: 75, kda: 4.4, csPerMin: 1.2, gd15: 230, comfort: 'signature' },
          { champId: 'leona', games: 7, winRate: 71, kda: 4.3, csPerMin: 1.2, gd15: 210, comfort: 'meta' },
          { champId: 'alistar', games: 6, winRate: 67, kda: 4.2, csPerMin: 1.3, gd15: 190, comfort: 'meta' }
        ]
      }
    ],
    macro: {
      gamesPlayed: 41,
      overallWr: 73.2,
      blueWr: 77.3,
      redWr: 68.4,
      avgDurationMin: 28.4,
      gd15: 1850,
      firstBloodRate: 71,
      firstTowerRate: 72,
      sixGrubRate: 75,
      firstDrakeRate: 62,
      heraldRate: 73,
      atakhanRate: 71,
      baronRate: 74,
      earlyWr: 81,
      midWr: 73,
      lateWr: 63,
      goldCurve: [0, 510, 1340, 1850, 2940, 4180, 4960, 5340],
      earlyPath: [
        { x: 26, y: 74, time: '1:30', label: { en: 'Aggressive Bot-to-Top', zh: '极速由下往上刷野' } },
        { x: 25, y: 34, time: '2:58', label: { en: 'Top Quadrant Level 3', zh: '2:58到上路三角草' } },
        { x: 18, y: 17, time: '3:18', label: { en: 'Bin Top Tower Dive', zh: '强越上路帮Bin建优势' } },
        { x: 37, y: 30, time: '6:02', label: { en: 'Forced 4v4 Grub Fight', zh: '强开六分钟巢虫团' } }
      ],
      gankZones: [
        { lane: 'TOP', x: 20, y: 18, pct: 50, successRate: 79 },
        { lane: 'MID', x: 49, y: 49, pct: 29, successRate: 72 },
        { lane: 'BOT', x: 80, y: 82, pct: 21, successRate: 66 }
      ],
      wardHotspots: [
        { x: 34, y: 28, intensity: 0.95, type: 'deep', label: { en: 'Top-Side Invade Ward', zh: '上半野区入侵进攻眼' } },
        { x: 52, y: 38, intensity: 0.87, type: 'control', label: { en: 'Raptor / River Flank', zh: '绕后TP侧翼眼位' } },
        { x: 64, y: 66, intensity: 0.76, type: 'stealth', label: { en: 'Drake Contention', zh: '小龙逼团侦查眼' } }
      ]
    },
    recentMatches: [
      {
        id: 'BLG-M1',
        date: '2026-12-15',
        tournament: 'LPL Split Playoffs',
        opponentTag: 'T1',
        side: 'blue',
        win: true,
        durationMin: 27,
        kills: 22,
        deaths: 11,
        gd15: 2510,
        grubs: 6,
        drakes: 3,
        barons: 1,
        picks: ['jax', 'wukong', 'aurora', 'kaisa', 'rakan'],
        oppPicks: ['rumble', 'vi', 'ori', 'varus', 'nautilus'],
        source: 'CURATED'
      }
    ]
  }
];
