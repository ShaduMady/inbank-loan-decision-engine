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

A loan is approved when `credit_score >= 1`. The engine finds the maximum approvable amount for the requested period. If no amount qualifies, it searches for an alternative period.

## Constraints

- Loan amount: 2000 – 10000 €
- Loan period: 12 – 60 months

## Setup

### Backend

```bash
cd backend
npm install
```

### Frontend

```bash
cd frontend
npm install
```

## Running the App

Open two terminals:

**Terminal 1 – Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 – Frontend:**
```bash
cd frontend
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## Running the Tests

**Backend:**
```bash
cd backend
npm test
```

**Frontend:**
```bash
cd frontend
npm test
```

## Test Users

| Personal Code | Segment | Credit Modifier | Has Debt |
|---|---|---|---|
| 49002010965 | – | – | Yes |
| 49002010976 | 1 | 100 | No |
| 49002010987 | 2 | 300 | No |
| 49002010998 | 3 | 1000 | No |

## API

**POST** `/api/loan-decision`

Request:
```json
{
  "personalCode": "49002010987",
  "loanAmount": 5000,
  "loanPeriod": 24
}
```

Response:
```json
{
  "success": true,
  "decision": "approved",
  "approvedAmount": 7200,
  "approvedPeriod": 24,
  "reasoning": "Approved for the maximum qualifying amount over 24 months"
}
```
