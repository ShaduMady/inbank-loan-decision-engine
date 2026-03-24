const { getUserProfile } = require('./userService');
const {
  isAmountApproved,
  findMaxApprovedAmount,
  findAlternativePeriod,
} = require('./creditService');

function evaluateLoanApplication(personalCode, requestedAmount, requestedPeriod) {
  const user = getUserProfile(personalCode);

  if (!user) {
    return {
      decision: 'rejected',
      approvedAmount: null,
      approvedPeriod: null,
      reasoning: 'Applicant not found in the system',
    };
  }

  if (user.hasDebt) {
    return {
      decision: 'rejected',
      approvedAmount: null,
      approvedPeriod: null,
      reasoning: 'Application rejected due to existing debt obligations',
    };
  }

  const { creditModifier } = user;

  if (isAmountApproved(creditModifier, requestedAmount, requestedPeriod)) {
    const maxAmount = findMaxApprovedAmount(creditModifier, requestedPeriod);
    return {
      decision: 'approved',
      approvedAmount: maxAmount,
      approvedPeriod: requestedPeriod,
      reasoning: `Approved for the maximum qualifying amount over ${requestedPeriod} months`,
    };
  }

  const maxInPeriod = findMaxApprovedAmount(creditModifier, requestedPeriod);
  if (maxInPeriod !== null) {
    return {
      decision: 'approved',
      approvedAmount: maxInPeriod,
      approvedPeriod: requestedPeriod,
      reasoning: `Approved for a lower amount over the requested ${requestedPeriod} months`,
    };
  }

  const alternative = findAlternativePeriod(creditModifier, requestedAmount);
  if (alternative) {
    return {
      decision: 'approved',
      approvedAmount: alternative.approvedAmount,
      approvedPeriod: alternative.approvedPeriod,
      reasoning: `Approved with an adjusted loan period of ${alternative.approvedPeriod} months`,
    };
  }

  return {
    decision: 'rejected',
    approvedAmount: null,
    approvedPeriod: null,
    reasoning: 'No suitable loan offer could be found for the given profile',
  };
}

module.exports = { evaluateLoanApplication };
