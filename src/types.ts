export type Lang = 'en' | 'zh';
export type Role = 'TOP' | 'JGL' | 'MID' | 'ADC' | 'SUP';
export type Side = 'blue' | 'red';
export type DraftFormat = 'hard_fearless' | 'soft_fearless' | 'standard';
export type DraftActionType = 'ban' | 'pick';
export type Tier = 'S+' | 'S' | 'A' | 'B';
export type ComfortTier = 'signature' | 'meta' | 'pocket';

export interface BiText {
  en: string;
  zh: string;
}

export interface Champion {
  id: string;
  name: string;
  zhName: string;
  ddragonId: string;
  roles: Role[];
  tier: Tier;
  damageType: 'AD' | 'AP' | 'MIXED';
  adRatio: number; // 0..100
  apRatio: number; // 0..100
  archetype: BiText;
  proPresence: number; // 0..100 %
  proWinRate: number; // 0..100 %
  scores: {
    engage: number; // 0..10
    pick: number;
    poke: number;
    scaling: number;
    teamfight: number;
  };
  counters: string[]; // champ IDs this champ is strong against
  synergies: string[]; // champ IDs this champ pairs well with
}

export interface PlayerChampStat {
  champId: string;
  games: number;
  winRate: number;
  kda: number;
  csPerMin: number;
  gd15: number;
  comfort: ComfortTier;
}

export interface ProPlayer {
  id: string;
  handle: string;
  role: Role;
  nationality: string;
  kda: number;
  csm: number;
  dmgShare: number;
  gd15: number;
  killPart: number;
  visionPerMin: number;
  pool: PlayerChampStat[];
}

export interface JunglePathNode {
  x: number; // 0..100 on Summoner's Rift SVG
  y: number;
  time: string;
  label: BiText;
}

export interface GankZone {
  lane: 'TOP' | 'MID' | 'BOT';
  x: number;
  y: number;
  pct: number; // % of early ganks (0-10m)
  successRate: number;
}

export interface WardHotspot {
  x: number;
  y: number;
  intensity: number; // 0..1
  type: 'control' | 'stealth' | 'deep';
  label: BiText;
}

export interface TeamMacroStats {
  gamesPlayed: number;
  overallWr: number;
  blueWr: number;
  redWr: number;
  avgDurationMin: number;
  gd15: number;
  firstBloodRate: number;
  firstTowerRate: number;
  sixGrubRate: number;
  firstDrakeRate: number;
  heraldRate: number;
  atakhanRate: number;
  baronRate: number;
  earlyWr: number; // <26m
  midWr: number; // 26-33m
  lateWr: number; // >33m
  goldCurve: number[]; // avg gold diff at [0, 5, 10, 15, 20, 25, 30, 35] min
  earlyPath: JunglePathNode[];
  gankZones: GankZone[];
  wardHotspots: WardHotspot[];
}

export interface MatchRecord {
  id: string;
  date: string;
  tournament: string;
  opponentTag: string;
  side: Side;
  win: boolean;
  durationMin: number;
  kills: number;
  deaths: number;
  gd15: number;
  grubs: number;
  drakes: number;
  barons: number;
  picks: string[]; // 5 champIds
  oppPicks: string[];
  source: 'GRID' | 'CURATED';
}

export interface ProTeam {
  id: string;
  name: string;
  tag: string;
  region: 'LTA' | 'LCK' | 'LPL' | 'LEC';
  accent: string;
  playstyle: BiText;
  identitySummary: BiText;
  roster: ProPlayer[];
  macro: TeamMacroStats;
  recentMatches: MatchRecord[];
}

export interface DraftStep {
  index: number;
  phase: 'BAN 1' | 'PICK 1' | 'BAN 2' | 'PICK 2';
  side: Side;
  action: DraftActionType;
  slotIndex: number; // 0..4
}

export interface CompletedGameDraft {
  gameNumber: number;
  winner: Side;
  bluePicks: string[];
  redPicks: string[];
  blueBans: string[];
  redBans: string[];
}

export interface DraftState {
  format: DraftFormat;
  bestOf: 3 | 5;
  gameNumber: number;
  stepIndex: number; // 0..20 (20 = draft complete)
  blueBans: (string | null)[];
  redBans: (string | null)[];
  bluePicks: (string | null)[];
  redPicks: (string | null)[];
  history: CompletedGameDraft[];
  actionLog: Array<{ step: DraftStep; champId: string }>;
}

export interface CompProfile {
  engage: number;
  pick: number;
  poke: number;
  scaling: number;
  teamfight: number;
  adPct: number;
  apPct: number;
  coveredRoles: Role[];
  missingRoles: Role[];
  flexCount: number;
  warnings: BiText[];
}

export interface DraftRecommendation {
  champId: string;
  score: number;
  action: DraftActionType;
  targetRole: Role;
  winDelta: number;
  reasons: BiText[];
}

export interface RoleScarcity {
  role: Role;
  remainingHighTier: number;
  totalHighTier: number;
  lockedCount: number;
  severity: 'ok' | 'tight' | 'critical';
}

export interface GridConnectionState {
  mode: 'curated' | 'live_api' | 'uploaded_json';
  apiKeySet: boolean;
  lastSyncedAt: string | null;
  ingestedSeriesCount: number;
  statusMessage: BiText;
}
