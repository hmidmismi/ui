import { describe, expect, it } from 'vitest';
import { nextOption } from '../src/components/next-option';
// @ts-expect-error: a plain script with no types
import { judge } from './visual/judge.mjs';

describe('arrow keys in the suggestions', () => {
  it('start at the first option going down and the last going up', () => {
    expect(nextOption(-1, 1, 3)).toBe(0);
    expect(nextOption(-1, -1, 3)).toBe(2);
  });

  it('wrap at both ends', () => {
    expect(nextOption(2, 1, 3)).toBe(0);
    expect(nextOption(0, -1, 3)).toBe(2);
  });
});

describe('the visual run verdict', () => {
  const passed = { status: 'passed', assertionResults: [{ status: 'passed' }] };

  it('passes a run in which everything passed', () => {
    expect(judge({ success: true, testResults: [passed] }).ok).toBe(true);
  });

  it('fails a file that failed without a failed check', () => {
    const verdict = judge({ success: false, testResults: [passed, { status: 'failed', assertionResults: [] }] });
    expect(verdict.ok).toBe(false);
    expect(verdict.broken).toHaveLength(1);
  });

  it('fails a run with no checks, and one the runner failed', () => {
    expect(judge({ success: true, testResults: [] }).ok).toBe(false);
    expect(judge({ success: false, testResults: [passed] }).ok).toBe(false);
  });
});
