const express = require('express');
const router = express.Router();
const { validateLoanRequest } = require('../middleware/validate');
const { evaluateLoanApplication } = require('../services/decisionEngine');

router.post('/loan-decision', validateLoanRequest, (req, res) => {
  const { personalCode, loanAmount, loanPeriod } = req.body;

  const result = evaluateLoanApplication(personalCode, loanAmount, loanPeriod);

  res.json({ success: true, ...result });
});

module.exports = router;
