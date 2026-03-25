function LoanResult({ result, onReset }) {
  const approved = result.decision === 'approved';

  return (
    <div className={`result ${approved ? 'result--approved' : 'result--rejected'}`}>
      <div className="result__badge">
        {approved ? 'Approved' : 'Rejected'}
      </div>

      {approved && (
        <p className="result__amount">
          €{result.approvedAmount.toLocaleString()} over {result.approvedPeriod} months
        </p>
      )}

      <p className="result__reasoning">{result.reasoning}</p>

      <button className="btn btn--secondary" onClick={onReset}>
        Try Again
      </button>
    </div>
  );
}

export default LoanResult;
