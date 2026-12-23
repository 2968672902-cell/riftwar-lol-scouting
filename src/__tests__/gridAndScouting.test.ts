import { describe, expect, it } from 'vitest';
import { mergeGridMatchesIntoTeams, parseGridSeriesJson, SAMPLE_GRID_SERIES_JSON } from '../data/gridClient';
import { PRO_TEAMS } from '../data/proTeams';
import { buildMarkdownReport, generateExecutiveBrief } from '../engine/scoutingAnalytics';

describe('GRID Data Adapter & Scouting Analytics', () => {
  it('parses official GRID series state JSON and merges games into ProTeams cleanly', () => {
    const parsed = parseGridSeriesJson(SAMPLE_GRID_SERIES_JSON);
    expect(parsed.seriesCount).toBe(1);
    expect(parsed.matchesByTeamTag.C9).toHaveLength(1);
    expect(parsed.matchesByTeamTag.FLY).toHaveLength(1);
    expect(parsed.matchesByTeamTag.C9[0].picks).toEqual(['ambessa', 'vi', 'aurora', 'varus', 'rell']);

    const merged = mergeGridMatchesIntoTeams(PRO_TEAMS, parsed);
    const c9Before = PRO_TEAMS.find((t) => t.tag === 'C9')!;
    const c9After = merged.find((t) => t.tag === 'C9')!;
    expect(c9After.macro.gamesPlayed).toBe(c9Before.macro.gamesPlayed + 1);
    expect(c9After.recentMatches[0].source).toBe('GRID');
  });

  it('generates executive match brief, target bans, Fearless depth scores, and Markdown report', () => {
    const c9 = PRO_TEAMS.find((t) => t.id === 'c9')!;
    const tl = PRO_TEAMS.find((t) => t.id === 'tl')!;
    const brief = generateExecutiveBrief(c9, tl);

    expect(brief.winConditions).toHaveLength(3);
    expect(brief.targetBans).toHaveLength(3);
    expect(brief.oppDepth).toHaveLength(5);

    const md = buildMarkdownReport(c9, tl);
    expect(md).toContain('RIFTWAR ROOM — Executive Scouting Report');
    expect(md).toContain('Cloud9 Kia (C9) vs Team Liquid Honda (TL)');
    expect(md).toContain('Target Ban Alerts');
  });
});
