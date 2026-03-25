import { useState } from 'react';
import LoanForm from './components/LoanForm';
import LoanResult from './components/LoanResult';

function App() {
  const [result, setResult] = useState(null);

  const handleReset = () => setResult(null);

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Loan Decision Engine</h1>
        {result ? (
          <LoanResult result={result} onReset={handleReset} />
        ) : (
          <LoanForm onResult={setResult} />
        )}
      </div>
    </div>
  );
}

export default App;
