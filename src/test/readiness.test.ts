import { describe, it, expect } from 'vitest';
import { readinessScore } from '@/data/demo';
describe('loan readiness score', () => {
  it('is the share of completed checks', () => { expect(readinessScore([{label:'a',done:true,note:''},{label:'b',done:false,note:''}])).toBe(50); });
  it('sample business scores 83', () => { expect(readinessScore()).toBe(83); });
});
