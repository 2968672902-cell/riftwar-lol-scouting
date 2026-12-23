import { ShieldAlert, Users } from 'lucide-react';
import { useState } from 'react';
import { CHAMP_BY_ID, ROLES } from '../data/champions';
import { computePlayerFearlessDepth } from '../engine/scoutingAnalytics';
import type { Lang, ProPlayer, ProTeam, Role } from '../types';
import { ChampAvatar } from './ChampAvatar';

interface PlayerPoolsViewProps {
  ourTeam: ProTeam;
  oppTeam: ProTeam;
  lang: Lang;
}

function PlayerCard({ player, team, lang }: { player: ProPlayer; team: ProTeam; lang: Lang }) {
  const zh = lang === 'zh';
  const depth = computePlayerFearlessDepth(player);

  return (
    <div className="panel player-card-box">
      <div className="player-card-hdr">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="role-tag">{player.role}</span>
            <strong style={{ fontSize: 17, color: '#F8FAFC' }}>{player.handle}</strong>
            <span className="pill neutral">{team.tag}</span>
            <span className="muted-xs">{player.nationality}</span>
          </div>
          <div className="player-stats-line">
            <span>KDA <strong>{player.kda}</strong></span>
            <span>CS/m <strong>{player.csm}</strong></span>
            <span>DMG <strong>{player.dmgShare}%</strong></span>
            <span>GD@15 <strong style={{ color: player.gd15 >= 0 ? '#4ADE80' : '#FB7185' }}>{player.gd15 >= 0 ? `+${player.gd15}` : player.gd15}</strong></span>
            <span>KP <strong>{player.killPart}%</strong></span>
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div className="muted-xs">{zh ? '全局BP深度' : 'FEARLESS DEPTH'}</div>
          <div style={{ fontSize: 20, fontWeight: 800, fontFamily: '"JetBrains Mono", monospace', color: depth.vulnerableInGame45 ? '#F59E0B' : '#4ADE80' }}>
            {depth.depthScore}<span style={{ fontSize: 11, color: '#94A3B8' }}>/100</span>
          </div>
          {depth.vulnerableInGame45 && (
            <span className="pill amber" style={{ marginTop: 2 }}>
              <ShieldAlert size={10} /> {zh ? 'G4-5可针对' : 'G4-5 PINCH'}
            </span>
          )}
        </div>
      </div>

      <div className="pool-table">
        {player.pool.map((entry) => {
          const champ = CHAMP_BY_ID[entry.champId];
          return (
            <div key={entry.champId} className="pool-row">
              <ChampAvatar champId={entry.champId} size={34} borderColor={entry.comfort === 'signature' ? '#C8AA6E' : 'rgba(148,163,184,0.35)'} />
              <div style={{ minWidth: 94 }}>
                <div style={{ fontWeight: 600, fontSize: 13 }}>{zh ? champ?.zhName : champ?.name}</div>
                <span className={`comfort-tag ${entry.comfort}`}>
                  {entry.comfort === 'signature' ? (zh ? '招牌绝活' : 'SIGNATURE') : entry.comfort === 'pocket' ? (zh ? '奇兵暗招' : 'POCKET') : zh ? '版本常规' : 'META'}
                </span>
              </div>
              <div className="mono-sm">{entry.games}G</div>
              <div className="mono-sm" style={{ color: entry.winRate >= 70 ? '#4ADE80' : entry.winRate >= 55 ? '#E2E8F0' : '#FB7185' }}>
                {entry.winRate}% WR
              </div>
              <div className="mono-sm">KDA {entry.kda}</div>
              <div className="mono-sm" style={{ color: entry.gd15 >= 0 ? '#38BDF8' : '#FB7185' }}>
                {entry.gd15 >= 0 ? `+${entry.gd15}` : entry.gd15} GD15
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function PlayerPoolsView({ ourTeam, oppTeam, lang }: PlayerPoolsViewProps) {
  const zh = lang === 'zh';
  const [selectedRole, setSelectedRole] = useState<Role | 'ALL'>('ALL');

  const rolesToShow = selectedRole === 'ALL' ? ROLES : [selectedRole];

  return (
    <div className="view-stack">
      <div className="panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div className="panel-hdr" style={{ marginBottom: 0 }}>
          <Users size={16} color="#00AEEF" />
          <span>{zh ? '五路选手对位与全局 BP 英雄池深度矩阵' : 'Head-to-Head Roster Matchups & Fearless Pool Depth'}</span>
        </div>
        <div className="seg-tabs">
          <button className={`seg-btn ${selectedRole === 'ALL' ? 'active' : ''}`} onClick={() => setSelectedRole('ALL')}>
            {zh ? '全部五路' : 'ALL ROLES'}
          </button>
          {ROLES.map((r) => (
            <button key={r} className={`seg-btn ${selectedRole === r ? 'active' : ''}`} onClick={() => setSelectedRole(r)}>
              {r}
            </button>
          ))}
        </div>
      </div>

      {rolesToShow.map((role) => {
        const ourP = ourTeam.roster.find((p) => p.role === role)!;
        const oppP = oppTeam.roster.find((p) => p.role === role)!;
        return (
          <div key={role} className="h2h-grid">
            <PlayerCard player={ourP} team={ourTeam} lang={lang} />
            <PlayerCard player={oppP} team={oppTeam} lang={lang} />
          </div>
        );
      })}
    </div>
  );
}
