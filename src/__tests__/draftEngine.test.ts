import { describe, expect, it } from 'vitest';
import { PRO_TEAMS } from '../data/proTeams';
import {
  applyDraftAction,
  commitGameAndAdvance,
  computeDraftWinProb,
  computeRoleScarcity,
  createInitialDraftState,
  evaluateComp,
  getFearlessLockedSet,
  recommendNextActions,
  TOURNAMENT_DRAFT_STEPS,
  undoDraftAction
} from '../engine/draftEngine';

const c9 = PRO_TEAMS.find((t) => t.id === 'c9')!;
const fly = PRO_TEAMS.find((t) => t.id === 'fly')!;

describe('Fearless Draft Engine', () => {
  it('enforces the official 20-step tournament order, prevents duplicates, and supports undo', () => {
    expect(TOURNAMENT_DRAFT_STEPS).toHaveLength(20);
    let state = createInitialDraftState('hard_fearless', 5);

    state = applyDraftAction(state, 'skarner'); // B1 Ban
    expect(state.stepIndex).toBe(1);
    expect(state.blueBans[0]).toBe('skarner');

    // Duplicate champion cannot be selected again in same game
    const dup = applyDraftAction(state, 'skarner');
    expect(dup.stepIndex).toBe(1);

    // Undo restores cleanly
    const undone = undoDraftAction(state);
    expect(undone.stepIndex).toBe(0);
    expect(undone.blueBans[0]).toBeNull();
  });

  it('locks all 10 Game 1 picks globally in Hard Fearless Game 2 and updates role scarcity', () => {
    let state = createInitialDraftState('hard_fearless', 5);
    const seq = [
      'skarner', 'aurora', 'rumble', 'kalista', 'rell', 'vi', // 6 bans
      'ksante', 'sejuani', 'ori', 'wukong', 'azir', 'kaisa', // 6 picks
      'renata', 'nautilus', 'yone', 'varus', // 4 bans
      'rakan', 'ezreal', 'alistar', 'gnar' // 4 picks
    ];
    for (const id of seq) {
      state = applyDraftAction(state, id);
    }
    expect(state.stepIndex).toBe(20);

    const g2 = commitGameAndAdvance(state, 'blue');
    expect(g2.gameNumber).toBe(2);
    expect(g2.history).toHaveLength(1);

    const locked = getFearlessLockedSet(g2, 'red');
    expect(locked.size).toBe(10);
    expect(locked.has('ksante')).toBe(true);
    expect(locked.has('kaisa')).toBe(true);

    // Locked champion cannot be picked/banned in Game 2 Hard Fearless
    const blocked = applyDraftAction(g2, 'ksante');
    expect(blocked.stepIndex).toBe(0);

    const scarcity = computeRoleScarcity(g2, 'blue');
    expect(scarcity).toHaveLength(5);
    expect(scarcity.some((s) => s.lockedCount > 0)).toBe(true);
  });

  it('evaluates AD/AP imbalance warnings, win probability, and AI recommendations', () => {
    const heavyAd = evaluateComp(['ambessa', 'vi', 'corki', 'varus', 'leona']);
    expect(heavyAd.adPct).toBeGreaterThanOrEqual(75);
    expect(heavyAd.warnings.length).toBeGreaterThan(0);

    let state = createInitialDraftState('hard_fearless', 5);
    const recsBan = recommendNextActions(state, c9, fly, 5);
    expect(recsBan).toHaveLength(5);
    expect(recsBan[0].action).toBe('ban');
    expect(recsBan[0].reasons.length).toBeGreaterThan(0);

    // Step into Pick Phase 1 and verify pick recommendations & win prob bounds
    for (let i = 0; i < 6; i++) {
      const top = recommendNextActions(state, c9, fly, 1)[0];
      state = applyDraftAction(state, top.champId);
    }
    const recsPick = recommendNextActions(state, c9, fly, 5);
    expect(recsPick[0].action).toBe('pick');

    const prob = computeDraftWinProb(state, c9, fly);
    expect(prob.bluePct + prob.redPct).toBe(100);
    expect(prob.bluePct).toBeGreaterThanOrEqual(22);
    expect(prob.bluePct).toBeLessThanOrEqual(78);
  });
});
