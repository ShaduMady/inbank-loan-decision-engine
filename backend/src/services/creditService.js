const AMOUNT_MIN = 2000;
const AMOUNT_MAX = 10000;
const PERIOD_MIN = 12;
const PERIOD_MAX = 60;

function calculateCreditScore(creditModifier, loanAmount, loanPeriod) {
  return (creditModifier / loanAmount) * loanPeriod;
}

function isAmountApproved(creditModifier, loanAmount, loanPeriod) {
  return calculateCreditScore(creditModifier, loanAmount, loanPeriod) >= 1;
}

function findMaxApprovedAmount(creditModifier, loanPeriod) {
  if (!isAmountApproved(creditModifier, AMOUNT_MIN, loanPeriod)) {
    return null;
  }

  const ideal = Math.floor(creditModifier * loanPeriod);
  return Math.min(ideal, AMOUNT_MAX);
}

function findAlternativePeriod(creditModifier, requestedAmount) {
  for (let period = PERIOD_MIN; period <= PERIOD_MAX; period++) {
    if (isAmountApproved(creditModifier, requestedAmount, period)) {
      const maxAmount = findMaxApprovedAmount(creditModifier, period);
      return { approvedAmount: maxAmount, approvedPeriod: period };
    }
  }

  for (let period = PERIOD_MIN; period <= PERIOD_MAX; period++) {
    if (isAmountApproved(creditModifier, AMOUNT_MIN, period)) {
      const maxAmount = findMaxApprovedAmount(creditModifier, period);
      return { approvedAmount: maxAmount, approvedPeriod: period };
    }
  }

  return null;
}

module.exports = {
  calculateCreditScore,
  isAmountApproved,
  findMaxApprovedAmount,
  findAlternativePeriod,
  AMOUNT_MIN,
  AMOUNT_MAX,
  PERIOD_MIN,
  PERIOD_MAX,
};
