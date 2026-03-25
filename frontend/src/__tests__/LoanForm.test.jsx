import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import LoanForm from '../components/LoanForm';
import axios from 'axios';

vi.mock('axios');

describe('LoanForm', () => {
  const onResult = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders all input fields and the submit button', () => {
    render(<LoanForm onResult={onResult} />);
    expect(screen.getByLabelText(/personal code/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/loan amount/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/loan period/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /apply/i })).toBeInTheDocument();
  });

  it('shows validation errors when form is submitted empty', async () => {
    render(<LoanForm onResult={onResult} />);
    fireEvent.click(screen.getByRole('button', { name: /apply/i }));
    expect(await screen.findByText(/personal code is required/i)).toBeInTheDocument();
  });

  it('shows error when amount is out of range', async () => {
    render(<LoanForm onResult={onResult} />);
    fireEvent.change(screen.getByLabelText(/personal code/i), { target: { value: '49002010976' } });
    fireEvent.change(screen.getByLabelText(/loan amount/i), { target: { value: '500' } });
    fireEvent.change(screen.getByLabelText(/loan period/i), { target: { value: '24' } });
    fireEvent.click(screen.getByRole('button', { name: /apply/i }));
    expect(await screen.findByText(/2000/i)).toBeInTheDocument();
  });

  it('calls onResult with the response on success', async () => {
    const mockData = { decision: 'approved', approvedAmount: 10000, approvedPeriod: 12, reasoning: 'Approved' };
    axios.post.mockResolvedValueOnce({ data: mockData });

    render(<LoanForm onResult={onResult} />);
    fireEvent.change(screen.getByLabelText(/personal code/i), { target: { value: '49002010998' } });
    fireEvent.change(screen.getByLabelText(/loan amount/i), { target: { value: '5000' } });
    fireEvent.change(screen.getByLabelText(/loan period/i), { target: { value: '24' } });
    fireEvent.click(screen.getByRole('button', { name: /apply/i }));

    await waitFor(() => expect(onResult).toHaveBeenCalledWith(mockData));
  });

  it('shows server error message on API failure', async () => {
    axios.post.mockRejectedValueOnce({ response: { data: { message: 'Server error' } } });

    render(<LoanForm onResult={onResult} />);
    fireEvent.change(screen.getByLabelText(/personal code/i), { target: { value: '49002010976' } });
    fireEvent.change(screen.getByLabelText(/loan amount/i), { target: { value: '5000' } });
    fireEvent.change(screen.getByLabelText(/loan period/i), { target: { value: '24' } });
    fireEvent.click(screen.getByRole('button', { name: /apply/i }));

    expect(await screen.findByText(/server error/i)).toBeInTheDocument();
  });
});
