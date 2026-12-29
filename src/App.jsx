import { useMemo, useState } from 'react';
import LoanForm from './components/LoanForm.jsx';
import ResultCards from './components/ResultCards.jsx';
import LoanBreakdown from './components/LoanBreakdown.jsx';
import { calculateEmi, toMonths, validateLoan } from './utils/loan.js';

const EMPTY = { amount: '', rate: '', tenure: '', unit: 'years' };

export default function App() {
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => validateLoan(values), [values]);
  const isValid = !errors.amount && !errors.rate && !errors.tenure;

  // Derived from state, so it can never show a stale or invalid figure.
  const result = useMemo(() => {
    if (!submitted || !isValid) return null;
    const months = toMonths(Number(values.tenure), values.unit);
    return calculateEmi(Number(values.amount), Number(values.rate), months);
  }, [submitted, isValid, values]);

  // Show an error once the user has edited that field or pressed Calculate.
  const visibleErrors = Object.fromEntries(
    Object.entries(errors).map(([key, msg]) => [key, submitted || touched[key] ? msg : '']),
  );

  function handleChange(name, value) {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (name !== 'unit') setTouched((prev) => ({ ...prev, [name]: true }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  function handleReset() {
    setValues(EMPTY);
    setTouched({});
    setSubmitted(false);
  }

  return (
    <main>
      <header>
        <h1>Loan EMI Calculator</h1>
        <p>See your monthly instalment and the full cost of your loan.</p>
      </header>
      <div className="layout">
        <LoanForm values={values} errors={visibleErrors} onChange={handleChange}
          onSubmit={handleSubmit} onReset={handleReset} />
        <section aria-live="polite" aria-label="Results">
          {result ? (
            <>
              <ResultCards result={result} />
              <LoanBreakdown result={result} />
            </>
          ) : (
            <div className="card empty">Enter valid loan details and press Calculate.</div>
          )}
        </section>
      </div>
      <footer>Estimate only. Lender fees, taxes and rounding rules can change actual figures.</footer>
    </main>
  );
}
