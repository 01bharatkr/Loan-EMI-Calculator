import { formatINR } from '../utils/loan.js';

export default function ResultCards({ result }) {
  const cards = [
    { id: 'emi', label: 'Monthly EMI', value: result.emi },
    { id: 'interest', label: 'Total interest payable', value: result.totalInterest },
    { id: 'total', label: 'Total payment', value: result.totalPayment },
  ];
  return (
    <div className="results">
      {cards.map((c) => (
        <article key={c.id} className={`card stat ${c.id}`}>
          <h2>{c.label}</h2>
          <p data-testid={c.id}>{formatINR(c.value)}</p>
        </article>
      ))}
    </div>
  );
}
