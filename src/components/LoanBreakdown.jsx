import { formatINR } from '../utils/loan.js';

export default function LoanBreakdown({ result }) {
  const principalShare = (result.principal / result.totalPayment) * 100;
  const rows = [
    { id: 'principal', label: 'Principal', value: result.principal, share: principalShare },
    { id: 'interest', label: 'Interest', value: result.totalInterest, share: 100 - principalShare },
  ];
  return (
    <article className="card breakdown">
      <h2>Payment breakdown over {result.months} {result.months === 1 ? 'month' : 'months'}</h2>
      <div className="bar" role="img"
        aria-label={rows.map((r) => `${r.label} ${r.share.toFixed(1)}%`).join(', ')}>
        {rows.map((r) => <span key={r.id} className={r.id} style={{ width: `${r.share}%` }} />)}
      </div>
      <ul>
        {rows.map((r) => (
          <li key={r.id}>
            <i className={r.id} />
            {r.label} ({r.share.toFixed(1)}%)
            <strong>{formatINR(r.value)}</strong>
          </li>
        ))}
      </ul>
    </article>
  );
}
