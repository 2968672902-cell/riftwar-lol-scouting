import { CHAMP_BY_ID } from '../data/champions';
import type { BiText, ProPlayer, ProTeam } from '../types';

export interface PlayerDepthScore {
  player: ProPlayer;
  depthScore: number; // 0..100 Fearless Bo5 resilience
  signatureCount: number;
  vulnerableInGame45: boolean;
  topBanTarget: string;
}

export interface ExecutiveMatchBrief {
  headline: BiText;
  winConditions: BiText[];
  targetBans: Array<{ champId: string; playerHandle: string; role: string; wr: number; games: number; rationale: BiText }>;
  oppDepth: PlayerDepthScore[];
  ourDepth: PlayerDepthScore[];
}

export function computePlayerFearlessDepth(player: ProPlayer): PlayerDepthScore {
  const sigs = player.pool.filter((p) => p.comfort === 'signature').length;
  const solid = player.pool.filter((p) => p.winRate >= 67 && p.games >= 6).length;
  const totalPool = player.pool.length;
  const depthScore = Math.min(98, Math.round(totalPool * 8.5 + solid * 6.5 + sigs * 5.5));
  const best = [...player.pool].sort((a, b) => b.winRate * Math.sqrt(b.games) - a.winRate * Math.sqrt(a.games))[0];
  return {
    player,
    depthScore,
    signatureCount: sigs,
    vulnerableInGame45: depthScore < 78,
    topBanTarget: best?.champId ?? 'ksante'
  };
}

export function generateExecutiveBrief(ourTeam: ProTeam, oppTeam: ProTeam): ExecutiveMatchBrief {
  const oppDepth = oppTeam.roster.map(computePlayerFearlessDepth);
  const ourDepth = ourTeam.roster.map(computePlayerFearlessDepth);

  // Top 3 opponent signature targets ranked by winrate * sqrt(games)
  const targetBans = oppDepth
    .map((d) => {
      const entry = d.player.pool.find((p) => p.champId === d.topBanTarget) ?? d.player.pool[0];
      const champ = CHAMP_BY_ID[entry.champId];
      return {
        champId: entry.champId,
        playerHandle: d.player.handle,
        role: d.player.role,
        wr: entry.winRate,
        games: entry.games,
        score: entry.winRate * Math.sqrt(entry.games) + (entry.comfort === 'signature' ? 20 : 0),
        rationale: {
          en: `${d.player.handle} averages +${entry.gd15} GD@15 & ${entry.kda} KDA on ${champ?.name ?? entry.champId} (${entry.winRate}% WR).`,
          zh: `${d.player.handle} 使用 ${champ?.zhName ?? entry.champId} 场均 15 分钟对位经济差 +${entry.gd15}、KDA ${entry.kda}（胜率 ${entry.winRate}%）。`
        }
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const topGank = [...oppTeam.macro.gankZones].sort((a, b) => b.pct - a.pct)[0];
  const weakestOpp = [...oppDepth].sort((a, b) => a.depthScore - b.depthScore)[0];
  const sideGap = oppTeam.macro.blueWr - oppTeam.macro.redWr;

  const winConditions: BiText[] = [
    {
      en: `Neutralize ${oppTeam.tag}'s ${topGank.lane}-side bias (${topGank.pct}% of 0–10m ganks, ${topGank.successRate}% success) with early level-3 counter-vision.`,
      zh: `针对 ${oppTeam.tag} 前 10 分钟高达 ${topGank.pct}% 的 ${topGank.lane} 路 Gank 倾向（成功率 ${topGank.successRate}%），3 级前做好河道反蹲视野。`
    },
    oppTeam.macro.sixGrubRate >= oppTeam.macro.firstDrakeRate
      ? {
          en: `Contest 6-Voidgrub priority (${oppTeam.tag} holds ${oppTeam.macro.sixGrubRate}% 6-Grub rate) or trade cross-map for stacked First + Second Drake.`,
          zh: `${oppTeam.tag} 六巢虫控率达 ${oppTeam.macro.sixGrubRate}%——务必抢占上中线权争巢虫，或果断置换双小龙加快听牌节奏。`
        }
      : {
          en: `Disrupt ${oppTeam.tag}'s Drake stacking (${oppTeam.macro.firstDrakeRate}% First Drake rate) by pressuring Bot push priority at 4:45.`,
          zh: `${oppTeam.tag} 首龙控制率高达 ${oppTeam.macro.firstDrakeRate}%，4:45 前需抢下下路线权并联动打野控河道。`
        },
    {
      en: `Exploit Fearless Bo5 pool squeeze against ${weakestOpp.player.handle} (${weakestOpp.player.role}, Depth ${weakestOpp.depthScore}/100) via Phase-2 target bans in Games 3–5.`,
      zh: `利用全局 BP 后半程深度压制 ${weakestOpp.player.handle}（${weakestOpp.player.role}，英雄池深度 ${weakestOpp.depthScore}/100），第 3–5 局二轮针对封锁。`
    }
  ];

  const headline: BiText =
    sideGap >= 10
      ? {
          en: `${oppTeam.tag} is heavily Blue-side reliant (${oppTeam.macro.blueWr}% Blue vs ${oppTeam.macro.redWr}% Red) — force them onto Red side and punish via R5 counter-picks.`,
          zh: `${oppTeam.tag} 蓝色方胜率显著偏高（蓝 ${oppTeam.macro.blueWr}% vs 红 ${oppTeam.macro.redWr}%）——优先选蓝或利用红色方 R5 康特位打穿其节奏。`
        }
      : {
          en: `${oppTeam.tag} averages ${oppTeam.macro.gd15 >= 0 ? '+' : ''}${oppTeam.macro.gd15} GD@15 with ${oppTeam.macro.baronRate}% Baron control — match early objective tempo.`,
          zh: `${oppTeam.tag} 15 分钟平均经济差 ${oppTeam.macro.gd15 >= 0 ? '+' : ''}${oppTeam.macro.gd15}、大龙控率 ${oppTeam.macro.baronRate}%，需在前中期资源团寸步不让。`
        };

  return { headline, winConditions, targetBans, oppDepth, ourDepth };
}

/** Generates a clean Markdown Scouting Report coaches can paste into Notion/Discord or attach to match prep docs. */
export function buildMarkdownReport(ourTeam: ProTeam, oppTeam: ProTeam): string {
  const brief = generateExecutiveBrief(ourTeam, oppTeam);
  const lines = [
    `# RIFTWAR ROOM — Executive Scouting Report: ${ourTeam.name} (${ourTeam.tag}) vs ${oppTeam.name} (${oppTeam.tag})`,
    ``,
    `> **Matchup Headline**: ${brief.headline.en}`,
    ``,
    `## 1. Macro Telemetry Comparison`,
    `| Metric | ${ourTeam.tag} | ${oppTeam.tag} | Delta |`,
    `|---|---:|---:|---:|`,
    `| Overall Win Rate | ${ourTeam.macro.overallWr}% | ${oppTeam.macro.overallWr}% | ${(ourTeam.macro.overallWr - oppTeam.macro.overallWr).toFixed(1)}% |`,
    `| Blue / Red Side WR | ${ourTeam.macro.blueWr}% / ${ourTeam.macro.redWr}% | ${oppTeam.macro.blueWr}% / ${oppTeam.macro.redWr}% | — |`,
    `| Gold Diff @ 15m | ${ourTeam.macro.gd15 >= 0 ? '+' : ''}${ourTeam.macro.gd15} | ${oppTeam.macro.gd15 >= 0 ? '+' : ''}${oppTeam.macro.gd15} | ${ourTeam.macro.gd15 - oppTeam.macro.gd15} |`,
    `| 6-Grub Control | ${ourTeam.macro.sixGrubRate}% | ${oppTeam.macro.sixGrubRate}% | ${ourTeam.macro.sixGrubRate - oppTeam.macro.sixGrubRate}% |`,
    `| First Drake Rate | ${ourTeam.macro.firstDrakeRate}% | ${oppTeam.macro.firstDrakeRate}% | ${ourTeam.macro.firstDrakeRate - oppTeam.macro.firstDrakeRate}% |`,
    `| Baron Control | ${ourTeam.macro.baronRate}% | ${oppTeam.macro.baronRate}% | ${ourTeam.macro.baronRate - oppTeam.macro.baronRate}% |`,
    ``,
    `## 2. Priority Win Conditions`,
    ...brief.winConditions.map((w, i) => `${i + 1}. ${w.en}`),
    ``,
    `## 3. Target Ban Alerts vs ${oppTeam.tag}`,
    ...brief.targetBans.map((b) => `- **${CHAMP_BY_ID[b.champId]?.name ?? b.champId}** (${b.playerHandle} / ${b.role}) — ${b.rationale.en}`),
    ``,
    `## 4. Fearless Bo5 Champion Pool Depth (${oppTeam.tag})`,
    ...brief.oppDepth.map(
      (d) =>
        `- **${d.player.role} ${d.player.handle}**: Depth **${d.depthScore}/100** (${d.signatureCount} signatures)${d.vulnerableInGame45 ? ' — *PINCH TARGET IN GAMES 4-5*' : ''}`
    ),
    ``,
    `---`,
    `*Generated by RIFTWAR ROOM (Cloud9 × JetBrains Hackathon Category 2).*`
  ];
  return lines.join('\n');
}
