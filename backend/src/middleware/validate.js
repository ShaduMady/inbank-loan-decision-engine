const AMOUNT_MIN = 2000;
const AMOUNT_MAX = 10000;
const PERIOD_MIN = 12;
const PERIOD_MAX = 60;

function validateLoanRequest(req, res, next) {
  const { personalCode, loanAmount, loanPeriod } = req.body;

  if (!personalCode || typeof personalCode !== 'string' || personalCode.trim() === '') {
    return res.status(400).json({ success: false, message: 'Personal code is required' });
  }

  const amount = Number(loanAmount);
  const period = Number(loanPeriod);

  if (isNaN(amount) || amount < AMOUNT_MIN || amount > AMOUNT_MAX) {
    return res.status(400).json({
      success: false,
      message: `Loan amount must be between ${AMOUNT_MIN} and ${AMOUNT_MAX}`,
    });
  }

  if (isNaN(period) || !Number.isInteger(period) || period < PERIOD_MIN || period > PERIOD_MAX) {
    return res.status(400).json({
      success: false,
      message: `Loan period must be an integer between ${PERIOD_MIN} and ${PERIOD_MAX} months`,
    });
  }

  req.body.loanAmount = amount;
  req.body.loanPeriod = period;

  next();
}

module.exports = { validateLoanRequest };
