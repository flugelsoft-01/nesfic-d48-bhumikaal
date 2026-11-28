/**
 * Assam Land Measurement Utilities
 * 1 Bigha = 5 Katha = 100 Lessa
 * 1 Katha = 20 Lessa
 * 1 Lessa ≈ 13.378 sq. meters (Assam standard)
 */

export const LESSAS_PER_KATHA = 20;
export const KATHAS_PER_BIGHA = 5;
export const LESSAS_PER_BIGHA = LESSAS_PER_KATHA * KATHAS_PER_BIGHA; // 100
export const SQM_PER_LESSA = 13.378;

export interface BKL {
  bigha: number;
  katha: number;
  lessa: number;
}

export function fromBKL(bigha: number, katha: number, lessa: number): number {
  return bigha * LESSAS_PER_BIGHA + katha * LESSAS_PER_KATHA + lessa;
}

export function toBKL(totalLessas: number): BKL {
  const safe = Math.max(0, Math.round(totalLessas));
  const bigha = Math.floor(safe / LESSAS_PER_BIGHA);
  const remAfterBigha = safe % LESSAS_PER_BIGHA;
  const katha = Math.floor(remAfterBigha / LESSAS_PER_KATHA);
  const lessa = remAfterBigha % LESSAS_PER_KATHA;
  return { bigha, katha, lessa };
}

export function formatBKL(totalLessas: number): string {
  const { bigha, katha, lessa } = toBKL(totalLessas);
  return `${bigha}B - ${katha}K - ${lessa}L`;
}

export function toSqMeters(totalLessas: number): number {
  return Math.round(totalLessas * SQM_PER_LESSA * 10) / 10;
}

export function toHectares(totalLessas: number): number {
  return Math.round(((totalLessas * SQM_PER_LESSA) / 10000) * 10000) / 10000;
}
