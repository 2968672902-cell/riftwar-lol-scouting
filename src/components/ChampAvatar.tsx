import { useState } from 'react';
import { CHAMP_BY_ID, getChampionIconUrl } from '../data/champions';

interface ChampAvatarProps {
  champId: string;
  size?: number;
  dimmed?: boolean;
  lockedBadge?: string;
  borderColor?: string;
  rounded?: number;
}

const ROLE_COLOR: Record<string, string> = {
  TOP: '#F97316',
  JGL: '#22C55E',
  MID: '#A855F7',
  ADC: '#EF4444',
  SUP: '#38BDF8'
};

export function ChampAvatar({
  champId,
  size = 44,
  dimmed = false,
  lockedBadge,
  borderColor = 'rgba(200, 170, 110, 0.45)',
  rounded = 6
}: ChampAvatarProps) {
  const [failed, setFailed] = useState(false);
  const champ = CHAMP_BY_ID[champId];
  const primaryRole = champ?.roles[0] ?? 'MID';
  const accent = ROLE_COLOR[primaryRole] ?? '#00AEEF';
  const initials = (champ?.name ?? champId).replace(/[^A-Za-z]/g, '').slice(0, 2).toUpperCase();

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        borderRadius: rounded,
        overflow: 'hidden',
        border: `1.5px solid ${borderColor}`,
        background: `radial-gradient(circle at 35% 30%, ${accent}55, #091322)`,
        flexShrink: 0,
        filter: dimmed ? 'grayscale(0.62) brightness(0.66)' : 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
      title={champ ? `${champ.name} (${champ.zhName}) — ${champ.roles.join('/')}` : champId}
    >
      {champ && !failed ? (
        <img
          src={getChampionIconUrl(champ.ddragonId)}
          alt={champ.name}
          width={size}
          height={size}
          loading="lazy"
          onError={() => setFailed(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transform: 'scale(1.08)' }}
        />
      ) : (
        <span
          style={{
            fontFamily: '"JetBrains Mono", monospace',
            fontWeight: 700,
            fontSize: Math.max(11, Math.round(size * 0.34)),
            color: '#F0E6D2'
          }}
        >
          {initials}
        </span>
      )}

      {lockedBadge && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            padding: '1px 0',
            background: 'rgba(10, 8, 16, 0.86)',
            borderTop: '1px solid rgba(248, 113, 113, 0.55)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: '"JetBrains Mono", monospace',
            fontWeight: 700,
            fontSize: Math.max(8, Math.round(size * 0.2)),
            color: '#FCA5A5',
            letterSpacing: '0.04em'
          }}
        >
          {lockedBadge}
        </div>
      )}
    </div>
  );
}
