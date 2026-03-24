const {
  calculateCreditScore,
  isAmountApproved,
  findMaxApprovedAmount,
  findAlternativePeriod,
} = require('../src/services/creditService');

describe('calculateCreditScore', () => {
  it('returns correct score', () => {
    expect(calculateCreditScore(300, 6000, 20)).toBeCloseTo(1);
  });

  it('returns score above 1 when modifier is high', () => {
    expect(calculateCreditScore(1000, 2000, 12)).toBeGreaterThan(1);
  });

  it('returns score below 1 when modifier is low', () => {
    expect(calculateCreditScore(100, 10000, 12)).toBeLessThan(1);
  });
});

describe('isAmountApproved', () => {
  it('returns true when credit score >= 1', () => {
    expect(isAmountApproved(300, 3000, 12)).toBe(true);
  });

  it('returns false when credit score < 1', () => {
    expect(isAmountApproved(100, 10000, 12)).toBe(false);
  });
});

describe('findMaxApprovedAmount', () => {
  it('returns the ideal amount capped at 10000', () => {
    expect(findMaxApprovedAmount(1000, 60)).toBe(10000);
  });

  it('returns the exact ideal amount when within range', () => {
    expect(findMaxApprovedAmount(300, 12)).toBe(3600);
  });

  it('returns null when minimum amount is not approvable', () => {
    expect(findMaxApprovedAmount(100, 12)).toBeNull();
  });
});

describe('findAlternativePeriod', () => {
  it('finds an alternative period when requested period does not work', () => {
    const result = findAlternativePeriod(100, 5000);
    expect(result).not.toBeNull();
    expect(result.approvedPeriod).toBeGreaterThanOrEqual(12);
    expect(result.approvedPeriod).toBeLessThanOrEqual(60);
  });

  it('returns null when no period makes the loan work', () => {
    expect(findAlternativePeriod(1, 10000)).toBeNull();
  });
});
