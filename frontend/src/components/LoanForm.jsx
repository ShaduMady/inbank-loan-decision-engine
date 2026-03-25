import { useState } from 'react';
import axios from 'axios';

const AMOUNT_MIN = 2000;
const AMOUNT_MAX = 10000;
const PERIOD_MIN = 12;
const PERIOD_MAX = 60;

function validate(fields) {
  const errors = {};

  if (!fields.personalCode.trim()) {
    errors.personalCode = 'Personal code is required';
  }

  const amount = Number(fields.loanAmount);
  if (!fields.loanAmount || isNaN(amount) || amount < AMOUNT_MIN || amount > AMOUNT_MAX) {
    errors.loanAmount = `Amount must be between €${AMOUNT_MIN} and €${AMOUNT_MAX}`;
  }

  const period = Number(fields.loanPeriod);
  if (!fields.loanPeriod || isNaN(period) || period < PERIOD_MIN || period > PERIOD_MAX) {
    errors.loanPeriod = `Period must be between ${PERIOD_MIN} and ${PERIOD_MAX} months`;
  }

  return errors;
}

function LoanForm({ onResult }) {
  const [fields, setFields] = useState({ personalCode: '', loanAmount: '', loanPeriod: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState(null);

  const handleChange = (e) => {
    setFields({ ...fields, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate(fields);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setServerError(null);

    try {
      const { data } = await axios.post('http://localhost:5000/api/loan-decision', {
        personalCode: fields.personalCode.trim(),
        loanAmount: Number(fields.loanAmount),
        loanPeriod: Number(fields.loanPeriod),
      });
      onResult(data);
    } catch (err) {
      const message = err.response?.data?.message || 'Something went wrong. Please try again.';
      setServerError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="personalCode">Personal Code</label>
        <input
          id="personalCode"
          name="personalCode"
          type="text"
          value={fields.personalCode}
          onChange={handleChange}
          placeholder="e.g. 49002010976"
          className={errors.personalCode ? 'input input--error' : 'input'}
        />
        {errors.personalCode && <span className="error-text">{errors.personalCode}</span>}
      </div>

      <div className="field">
        <label htmlFor="loanAmount">Loan Amount (€)</label>
        <input
          id="loanAmount"
          name="loanAmount"
          type="number"
          value={fields.loanAmount}
          onChange={handleChange}
          placeholder="2000 – 10000"
          min={AMOUNT_MIN}
          max={AMOUNT_MAX}
          className={errors.loanAmount ? 'input input--error' : 'input'}
        />
        {errors.loanAmount && <span className="error-text">{errors.loanAmount}</span>}
      </div>

      <div className="field">
        <label htmlFor="loanPeriod">Loan Period (months)</label>
        <input
          id="loanPeriod"
          name="loanPeriod"
          type="number"
          value={fields.loanPeriod}
          onChange={handleChange}
          placeholder="12 – 60"
          min={PERIOD_MIN}
          max={PERIOD_MAX}
          className={errors.loanPeriod ? 'input input--error' : 'input'}
        />
        {errors.loanPeriod && <span className="error-text">{errors.loanPeriod}</span>}
      </div>

      {serverError && <p className="server-error">{serverError}</p>}

      <button type="submit" className="btn btn--primary" disabled={loading}>
        {loading ? 'Checking...' : 'Apply for Loan'}
      </button>
    </form>
  );
}

export default LoanForm;
