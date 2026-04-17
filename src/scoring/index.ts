import { DIMENSION_KEYS } from '../types';
import type { DimensionKey, Vendor, Weights } from '../types';

export type DimensionContribution = {
  key: DimensionKey;
  score: number; // 0-10 raw
  weight: number; // 0-10
  weightedRaw: number; // score * weight
};

export type VendorScore = {
  vendor: Vendor;
  contributions: DimensionContribution[];
  weightSum: number;
  weightedSum: number;
  score: number; // 0-100
};

export function computeVendorScore(vendor: Vendor, weights: Weights): VendorScore {
  const contributions: DimensionContribution[] = DIMENSION_KEYS.map((key) => {
    const score = vendor.scores[key];
    const weight = weights[key];
    return {
      key,
      score,
      weight,
      weightedRaw: score * weight,
    };
  });

  const weightSum = contributions.reduce((s, c) => s + c.weight, 0);
  const weightedSum = contributions.reduce((s, c) => s + c.weightedRaw, 0);

  // weighted average on a 0-10 scale, scaled to 0-100.
  const score = weightSum === 0 ? 0 : (weightedSum / weightSum) * 10;

  return {
    vendor,
    contributions,
    weightSum,
    weightedSum,
    score,
  };
}

export function rankVendors(vendors: Vendor[], weights: Weights): VendorScore[] {
  return vendors
    .map((v) => computeVendorScore(v, weights))
    .sort((a, b) => b.score - a.score);
}

export function topN<T>(arr: T[], n: number): T[] {
  return arr.slice(0, n);
}

export function formatScore(score: number): string {
  return score.toFixed(1);
}

// Summary stats for the overview dashboard.
export function summaryStats(vendors: Vendor[], weights: Weights) {
  const ranked = rankVendors(vendors, weights);
  const avgReadiness =
    ranked.reduce((s, r) => s + r.score, 0) / Math.max(ranked.length, 1);

  const highestPrivacy = vendors.reduce((best, v) =>
    v.scores.privacy > best.scores.privacy ? v : best,
  );

  const easiestImplementation = vendors.reduce((best, v) =>
    v.scores.easeOfImplementation > best.scores.easeOfImplementation ? v : best,
  );

  const bestWorkflowFit = vendors.reduce((best, v) =>
    v.scores.workflowFit > best.scores.workflowFit ? v : best,
  );

  return {
    vendorCount: vendors.length,
    avgReadiness,
    highestPrivacy,
    easiestImplementation,
    bestWorkflowFit,
    topRanked: ranked[0],
  };
}
