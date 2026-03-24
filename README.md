# Inbank Loan Decision Engine

A loan decision engine that evaluates loan applications based on a credit scoring algorithm.

## Project Structure

```
inbank-loan-decision-engine/
├── backend/    # Node.js + Express API
├── frontend/   # React application
└── README.md
```

## How It Works

The engine calculates a credit score using the formula:

```
credit_score = (credit_modifier / loan_amount) * loan_period
```

A loan is approved when `credit_score >= 1`. The engine also finds the maximum approvable amount, and if no amount qualifies in the requested period, it searches for an alternative period.

## Constraints

- Loan amount: 2000 – 10000 €
- Loan period: 12 – 60 months

## Setup

See `backend/` and `frontend/` folders for individual setup instructions.
