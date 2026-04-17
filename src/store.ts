import { create } from 'zustand';
import type { DimensionKey, ScenarioKey, Weights } from './types';
import { SCENARIO_BY_KEY, SCENARIOS } from './data/scenarios';

type WorkbenchState = {
  activeScenarioId: ScenarioKey;
  weights: Weights;
  setScenario: (key: ScenarioKey) => void;
  setWeight: (dim: DimensionKey, value: number) => void;
  resetWeightsToScenarioDefault: () => void;
};

const defaultScenario = SCENARIOS[0];

export const useWorkbench = create<WorkbenchState>((set, get) => ({
  activeScenarioId: defaultScenario.key,
  weights: { ...defaultScenario.defaultWeights },
  setScenario: (key) => {
    const s = SCENARIO_BY_KEY[key];
    if (!s) return;
    set({ activeScenarioId: key, weights: { ...s.defaultWeights } });
  },
  setWeight: (dim, value) => {
    const clamped = Math.max(0, Math.min(10, value));
    set({ weights: { ...get().weights, [dim]: clamped } });
  },
  resetWeightsToScenarioDefault: () => {
    const s = SCENARIO_BY_KEY[get().activeScenarioId];
    set({ weights: { ...s.defaultWeights } });
  },
}));
