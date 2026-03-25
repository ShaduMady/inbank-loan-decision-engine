import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import LoanResult from '../components/LoanResult';

describe('LoanResult', () => {
  const onReset = vi.fn();

  it('displays approved badge and amount when decision is approved', () => {
    const result = { decision: 'approved', approvedAmount: 8000, approvedPeriod: 24, reasoning: 'Approved for max amount' };
    render(<LoanResult result={result} onReset={onReset} />);
    expect(screen.getByText(/^Approved$/i)).toBeInTheDocument();
    expect(screen.getByText(/8,000/)).toBeInTheDocument();
    expect(screen.getByText(/24 months/i)).toBeInTheDocument();
  });

  it('displays rejected badge when decision is rejected', () => {
    const result = { decision: 'rejected', approvedAmount: null, approvedPeriod: null, reasoning: 'Has existing debt' };
    render(<LoanResult result={result} onReset={onReset} />);
    expect(screen.getByText(/rejected/i)).toBeInTheDocument();
    expect(screen.queryByText(/months/i)).not.toBeInTheDocument();
  });

  it('displays the reasoning text', () => {
    const result = { decision: 'rejected', approvedAmount: null, approvedPeriod: null, reasoning: 'Has existing debt' };
    render(<LoanResult result={result} onReset={onReset} />);
    expect(screen.getByText(/has existing debt/i)).toBeInTheDocument();
  });

  it('calls onReset when Try Again is clicked', () => {
    const result = { decision: 'rejected', approvedAmount: null, approvedPeriod: null, reasoning: 'Rejected' };
    render(<LoanResult result={result} onReset={onReset} />);
    fireEvent.click(screen.getByRole('button', { name: /try again/i }));
    expect(onReset).toHaveBeenCalledTimes(1);
  });
});
