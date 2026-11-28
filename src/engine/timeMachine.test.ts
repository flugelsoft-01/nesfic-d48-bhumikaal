import { describe, expect, it } from 'vitest';
import { SAMPLE_EVENTS } from '../data/assamVillageData';
import { formatBKL, fromBKL, toBKL } from './area';
import {
  buildDagLineage,
  diffVillageStates,
  reconstructVillageAtDate,
} from './timeMachine';

describe('Assam Area Arithmetic (Bigha-Katha-Lessa)', () => {
  it('converts between BKL and Lessa accurately', () => {
    expect(fromBKL(4, 2, 10)).toBe(450);
    expect(toBKL(450)).toEqual({ bigha: 4, katha: 2, lessa: 10 });
    expect(formatBKL(280)).toBe('2B - 4K - 0L');
  });
});

describe('Bitemporal Land Record Reconstruction', () => {
  it('reconstructs initial 1968 settlement with 6 original Dags', () => {
    const state = reconstructVillageAtDate(SAMPLE_EVENTS, '1968-04-01');
    expect(state.dags).toHaveLength(6);
    expect(state.totalAreaLessas).toBe(2040); // 20B - 2K - 0L
    const dag104 = state.dags.find((d) => d.dagNumber === '104');
    expect(dag104?.pattadars[0].name).toBe('Naren Chandra Medhi');
    expect(dag104?.areaLessas).toBe(500);
  });

  it('reconstructs inheritance on Dag 102 in 1980', () => {
    const state = reconstructVillageAtDate(SAMPLE_EVENTS, '1980-01-01');
    const dag102 = state.dags.find((d) => d.dagNumber === '102');
    expect(dag102?.pattadars).toHaveLength(2);
    expect(dag102?.pattadars.map((p) => p.name)).toEqual([
      'Bimal Kalita',
      'Ramen Kalita',
    ]);
  });

  it('conserves exact area across Batwara partition of Dag 104 in 1986', () => {
    const before = reconstructVillageAtDate(SAMPLE_EVENTS, '1985-12-31');
    const after = reconstructVillageAtDate(SAMPLE_EVENTS, '1986-03-22');

    expect(before.dags.find((d) => d.dagNumber === '104')).toBeDefined();
    expect(after.dags.find((d) => d.dagNumber === '104')).toBeUndefined();

    const d211 = after.dags.find((d) => d.dagNumber === '104/211');
    const d212 = after.dags.find((d) => d.dagNumber === '104/212');
    expect(d211?.areaLessas).toBe(300);
    expect(d212?.areaLessas).toBe(200);
    expect((d211?.areaLessas ?? 0) + (d212?.areaLessas ?? 0)).toBe(500);
    expect(after.totalAreaLessas).toBe(before.totalAreaLessas);
  });

  it('reconstructs 2026 state with 9 active Dags and +5L resurvey adjustment', () => {
    const state = reconstructVillageAtDate(SAMPLE_EVENTS, '2026-11-28');
    expect(state.dags).toHaveLength(9);
    expect(state.totalAreaLessas).toBe(2045); // +5L from 2002 resurvey on Dag 101
    const dag102_402 = state.dags.find((d) => d.dagNumber === '102/402');
    expect(dag102_402?.pattadars[0].name).toBe('TechnoNorth Agro Pvt. Ltd.');
    expect(dag102_402?.pattaNumber).toBe('88');
  });

  it('computes accurate Then-vs-Now diffs between 1970 and 2026', () => {
    const diffs = diffVillageStates(SAMPLE_EVENTS, '1970-01-01', '2026-11-28');
    const dag101Diff = diffs.find((d) => d.dagNumber === '101');
    expect(dag101Diff?.status).toBe('MODIFIED');
    const dag104Diff = diffs.find((d) => d.dagNumber === '104');
    expect(dag104Diff?.status).toBe('RETIRED');
    const dag104_212Diff = diffs.find((d) => d.dagNumber === '104/212');
    expect(dag104_212Diff?.status).toBe('SPLIT_OR_NEW');
  });

  it('builds complete lineage chain for Dag 102/402 back to 1968', () => {
    const lineage = buildDagLineage(SAMPLE_EVENTS, '102/402');
    const dagsInChain = lineage.map((n) => n.dagNumber);
    expect(dagsInChain).toContain('102');
    expect(dagsInChain).toContain('102/401');
    expect(dagsInChain).toContain('102/402');
  });
});
