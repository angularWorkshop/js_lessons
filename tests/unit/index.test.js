import { describe, expect, it } from 'vitest';
import { buildQualityGateSummary } from '../../src/index.js';

describe('quality gate summary', () => {
  it('returns canRelease true when all checks passed', () => {
    expect(
      buildQualityGateSummary([
        { name: 'test', passed: true },
        { name: 'build', passed: true },
      ]),
    ).toEqual({
      passedChecks: ['test', 'build'],
      failedChecks: [],
      canRelease: true,
    });
  });

  it('returns failed check names and canRelease false', () => {
    expect(
      buildQualityGateSummary([
        { name: 'test', passed: true },
        { name: 'lint', passed: false },
        { name: 'build', passed: false },
      ]),
    ).toEqual({
      passedChecks: ['test'],
      failedChecks: ['lint', 'build'],
      canRelease: false,
    });
  });

  it('keeps one stable shape even for an empty result list', () => {
    expect(buildQualityGateSummary([])).toEqual({
      passedChecks: [],
      failedChecks: [],
      canRelease: true,
    });
  });

  it('treats a check without a passed flag as failed and leaves the input alone', () => {
    const results = [
      { name: 'typecheck' },
      { name: 'test', passed: true },
    ];

    expect(buildQualityGateSummary(results)).toEqual({
      passedChecks: ['test'],
      failedChecks: ['typecheck'],
      canRelease: false,
    });
    expect(results).toEqual([{ name: 'typecheck' }, { name: 'test', passed: true }]);
  });
});
