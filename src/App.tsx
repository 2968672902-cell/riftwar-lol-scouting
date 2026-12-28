import { Activity, Database, FileSpreadsheet, Globe, Shield, Snowflake, Swords, Users } from 'lucide-react';
import { useState } from 'react';
import { FearlessDraftView } from './components/FearlessDraftView';
import { GridDataView } from './components/GridDataView';
import { HextechAramView } from './components/HextechAramView';
import { MacroTelemetryView } from './components/MacroTelemetryView';
import { PlayerPoolsView } from './components/PlayerPoolsView';
import { ScoutingBriefView } from './components/ScoutingBriefView';
import { type GridParsedResult, mergeGridMatchesIntoTeams } from './data/gridClient';
import { PRO_TEAMS } from './data/proTeams';
import type { GridConnectionState, Lang, ProTeam } from './types';

type TabId = 'brief' | 'draft' | 'aram' | 'pools' | 'macro' | 'grid';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [tab, setTab] = useState<TabId>('brief');
  const [teams, setTeams] = useState<ProTeam[]>(PRO_TEAMS);
  const [ourTeamId, setOurTeamId] = useState<string>('c9');
  const [oppTeamId, setOppTeamId] = useState<string>('fly');
  const [gridConn, setGridConn] = useState<GridConnectionState>({
    mode: 'curated',
    apiKeySet: false,
    lastSyncedAt: null,
    ingestedSeriesCount: 0,
    statusMessage: {
      en: 'CURATED 2026 SPLIT · GRID READY',
      zh: '预置 2026 职业数据集 · GRID 就绪'
    }
  });

  const zh = lang === 'zh';
  const ourTeam = teams.find((t) => t.id === ourTeamId) ?? teams[0];
  const oppTeam = teams.find((t) => t.id === oppTeamId) ?? teams[1];

  const handleIngestParsed = (parsed: GridParsedResult) => {
    setTeams((prev) => mergeGridMatchesIntoTeams(prev, parsed));
    setGridConn({
      mode: 'uploaded_json',
      apiKeySet: false,
      lastSyncedAt: new Date().toLocaleTimeString(),
      ingestedSeriesCount: gridConn.ingestedSeriesCount + parsed.seriesCount,
      statusMessage: {
        en: `GRID JSON INGESTED (+${parsed.seriesCount} SERIES)`,
        zh: `已导入 GRID JSON（+${parsed.seriesCount} 场系列赛）`
      }
    });
  };

  const handleLiveConnected = (seriesCount: number) => {
    setGridConn({
      mode: 'live_api',
      apiKeySet: true,
      lastSyncedAt: new Date().toLocaleTimeString(),
      ingestedSeriesCount: seriesCount,
      statusMessage: {
        en: `LIVE GRID API (${seriesCount} SERIES)`,
        zh: `GRID 实时连接（${seriesCount} 系列赛）`
      }
    });
  };

  const navItems: Array<{ id: TabId; icon: typeof FileSpreadsheet; en: string; zh: string }> = [
    { id: 'brief', icon: FileSpreadsheet, en: 'Scouting Brief', zh: '赛前简报' },
    { id: 'draft', icon: Swords, en: 'Fearless Draft', zh: '全局 BP 模拟' },
    { id: 'aram', icon: Snowflake, en: 'Hextech ARAM', zh: '海克斯大乱斗' },
    { id: 'pools', icon: Users, en: 'Player Pools', zh: '选手英雄池' },
    { id: 'macro', icon: Activity, en: 'Macro & Rift Map', zh: '宏观与地图' },
    { id: 'grid', icon: Database, en: 'GRID Pipeline', zh: 'GRID 数据源' }
  ];

  return (
    <div className="app-shell">
      {/* Top Broadcast Command Header */}
      <header className="topbar">
        <div className="brand-block">
          <div className="brand-emblem">
            <Shield size={18} color="#00AEEF" />
          </div>
          <div>
            <div className="brand-title">RIFTWAR ROOM</div>
            <div className="brand-sub">
              {zh ? 'Cloud9 × JetBrains · LoL 宏观情报与全局 BP 指挥系统' : 'Cloud9 × JetBrains · LoL Macro Scouting & Fearless Draft'}
            </div>
          </div>
        </div>

        {/* Team Matchup Selectors */}
        <div className="matchup-selectors">
          <div className="team-select-group">
            <label>{zh ? '我方战队' : 'OUR TEAM'}</label>
            <select
              value={ourTeamId}
              onChange={(e) => {
                const v = e.target.value;
                setOurTeamId(v);
                if (v === oppTeamId) {
                  const alt = teams.find((t) => t.id !== v);
                  if (alt) setOppTeamId(alt.id);
                }
              }}
            >
              {teams.map((t) => (
                <option key={t.id} value={t.id}>
                  [{t.region}] {t.name} ({t.tag})
                </option>
              ))}
            </select>
          </div>

          <span className="vs-mini">VS</span>

          <div className="team-select-group">
            <label>{zh ? '对手战队' : 'OPPONENT'}</label>
            <select
              value={oppTeamId}
              onChange={(e) => {
                const v = e.target.value;
                setOppTeamId(v);
                if (v === ourTeamId) {
                  const alt = teams.find((t) => t.id !== v);
                  if (alt) setOurTeamId(alt.id);
                }
              }}
            >
              {teams.map((t) => (
                <option key={t.id} value={t.id}>
                  [{t.region}] {t.name} ({t.tag})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Status Pill & Language Switch */}
        <div className="topbar-right">
          <button className="grid-badge" onClick={() => setTab('grid')}>
            <span className={`dot ${gridConn.mode === 'curated' ? 'cyan' : 'green'}`} />
            <span>{gridConn.statusMessage[lang]}</span>
          </button>
          <button className="btn-ghost" onClick={() => setLang((l) => (l === 'en' ? 'zh' : 'en'))}>
            <Globe size={14} /> {lang === 'en' ? '中文' : 'EN'}
          </button>
        </div>
      </header>

      {/* Primary Module Tabs */}
      <nav className="main-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`nav-tab ${tab === item.id ? 'active' : ''}`}
              onClick={() => setTab(item.id)}
            >
              <Icon size={15} />
              <span>{zh ? item.zh : item.en}</span>
            </button>
          );
        })}
      </nav>

      {/* Active War Room Module */}
      <main className="main-content">
        {tab === 'brief' && (
          <ScoutingBriefView
            ourTeam={ourTeam}
            oppTeam={oppTeam}
            lang={lang}
            onJumpToDraft={() => setTab('draft')}
          />
        )}
        {tab === 'draft' && <FearlessDraftView ourTeam={ourTeam} oppTeam={oppTeam} lang={lang} />}
        {tab === 'aram' && <HextechAramView lang={lang} />}
        {tab === 'pools' && <PlayerPoolsView ourTeam={ourTeam} oppTeam={oppTeam} lang={lang} />}
        {tab === 'macro' && <MacroTelemetryView ourTeam={ourTeam} oppTeam={oppTeam} lang={lang} />}
        {tab === 'grid' && (
          <GridDataView
            lang={lang}
            connection={gridConn}
            onIngestParsed={handleIngestParsed}
            onLiveConnected={handleLiveConnected}
          />
        )}
      </main>
    </div>
  );
}
