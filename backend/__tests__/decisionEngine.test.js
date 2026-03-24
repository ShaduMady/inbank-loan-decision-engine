const { evaluateLoanApplication } = require('../src/services/decisionEngine');

describe('evaluateLoanApplication', () => {
  describe('user with debt (49002010965)', () => {
    it('always rejects regardless of amount and period', () => {
      const result = evaluateLoanApplication('49002010965', 2000, 12);
      expect(result.decision).toBe('rejected');
      expect(result.approvedAmount).toBeNull();
    });

    it('rejects even for the minimum loan amount and maximum period', () => {
      const result = evaluateLoanApplication('49002010965', 2000, 60);
      expect(result.decision).toBe('rejected');
    });
  });

  describe('segment 1 user (49002010976, modifier=100)', () => {
    it('approves with an adjusted period when requested amount is too high', () => {
      const result = evaluateLoanApplication('49002010976', 10000, 12);
      expect(result.decision).toBe('approved');
      expect(result.approvedAmount).toBeGreaterThanOrEqual(2000);
      expect(result.approvedPeriod).toBeGreaterThan(12);
    });

    it('approves with an adjusted period when needed', () => {
      const result = evaluateLoanApplication('49002010976', 2000, 12);
      expect(result.decision).toBe('approved');
      expect(result.approvedAmount).toBeGreaterThanOrEqual(2000);
    });
  });

  describe('segment 2 user (49002010987, modifier=300)', () => {
    it('approves at the requested period and returns max amount', () => {
      const result = evaluateLoanApplication('49002010987', 3000, 12);
      expect(result.decision).toBe('approved');
      expect(result.approvedAmount).toBe(3600);
      expect(result.approvedPeriod).toBe(12);
    });

    it('approves for a higher amount than requested when possible', () => {
      const result = evaluateLoanApplication('49002010987', 2000, 12);
      expect(result.decision).toBe('approved');
      expect(result.approvedAmount).toBeGreaterThanOrEqual(2000);
    });
  });

  describe('segment 3 user (49002010998, modifier=1000)', () => {
    it('approves the maximum amount for any valid period', () => {
      const result = evaluateLoanApplication('49002010998', 2000, 12);
      expect(result.decision).toBe('approved');
      expect(result.approvedAmount).toBe(10000);
    });

    it('approves the maximum amount for the maximum period', () => {
      const result = evaluateLoanApplication('49002010998', 10000, 60);
      expect(result.decision).toBe('approved');
      expect(result.approvedAmount).toBe(10000);
    });
  });

  describe('unknown user', () => {
    it('rejects when personal code is not in the system', () => {
      const result = evaluateLoanApplication('00000000000', 5000, 24);
      expect(result.decision).toBe('rejected');
    });
  });
});
