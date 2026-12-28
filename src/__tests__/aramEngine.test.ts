import { describe, expect, it } from 'vitest';
import { AUGMENT_BY_ID, HEXTECH_AUGMENTS } from '../data/hextechAram';
import {
  computeAramBridgePower,
  createAramSession,
  rerollPlayerChampion,
  rerollSingleAugmentOffer,
  selectAramAugment,
  simulateBridgeClash,
  swapPlayerChampion
} from '../engine/aramEngine';

describe('Hextech ARAM Engine', () => {
  it('rolls 10 unique 5v5 champions, supports Howling Abyss dice reroll & bench swap, and per-slot D-roll', () => {
    expect(HEXTECH_AUGMENTS).toHaveLength(30);
    let s = createAramSession('standard');
    const all10 = new Set([...s.blueTeam, ...s.redTeam]);
    expect(all10.size).toBe(10);
    expect(s.rerollsLeft).toBe(2);
    expect(s.currentOffers).toHaveLength(3);

    // Reroll dice moves old champion onto shared team bench
    const origHero = s.blueTeam[0];
    s = rerollPlayerChampion(s);
    expect(s.rerollsLeft).toBe(1);
    expect(s.blueTeam[0]).not.toBe(origHero);
    expect(s.bench).toContain(origHero);

    // Swap back from bench cleanly
    s = swapPlayerChampion(s, origHero, true);
    expect(s.blueTeam[0]).toBe(origHero);

    // Per-slot D-roll replaces that card once and marks rerolled=true
    const oldOffer0 = s.currentOffers[0].augId;
    s = rerollSingleAugmentOffer(s, 0);
    expect(s.currentOffers[0].rerolled).toBe(true);
    expect(s.currentOffers[0].augId).not.toBe(oldOffer0);
  });

  it('transmutes all owned augments into Prismatics when picking Pandora Box and runs bridge clash sim', () => {
    let s = createAramSession('standard');
    s = selectAramAugment(s, 'deft'); // Silver
    s = selectAramAugment(s, 'vampirism'); // Gold
    s = selectAramAugment(s, 'pandora_box'); // Prismatic transmutation!

    expect(s.pickedAugments).toHaveLength(3);
    expect(s.pandoraLog).not.toBeNull();
    for (const id of s.pickedAugments) {
      expect(AUGMENT_BY_ID[id]?.tier).toBe('prismatic');
    }

    const power = computeAramBridgePower(s);
    expect(power.blueWinProb + power.redWinProb).toBe(100);
    expect(power.blueDpsIndex).toBeGreaterThanOrEqual(100);

    const clash = simulateBridgeClash(s);
    expect(clash.events).toHaveLength(3);
    expect(['blue', 'red']).toContain(clash.winner);
    expect(clash.blueDamage).toBeGreaterThan(0);
  });
});
