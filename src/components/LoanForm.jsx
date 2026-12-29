import { LIMITS } from '../utils/loan.js';

function Field({ id, label, prefix, suffix, value, error, hint, onChange, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className={`control${error ? ' invalid' : ''}`}>
        {prefix && <span>{prefix}</span>}
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={`${id}-note`}
        />
        {suffix && <span>{suffix}</span>}
        {children}
      </div>
      <p id={`${id}-note`} className={error ? 'error' : 'hint'} aria-live="polite">
        {error || hint}
      </p>
    </div>
  );
}

export default function LoanForm({ values, errors, onChange, onSubmit, onReset }) {
  return (
    <form className="card form" onSubmit={onSubmit} noValidate>
      <Field id="amount" label="Loan amount" prefix="₹" value={values.amount}
        error={errors.amount} hint="₹1,000 to ₹10 crore. Digits only."
        onChange={(v) => onChange('amount', v)} />
      <Field id="rate" label="Annual interest rate" suffix="%" value={values.rate}
        error={errors.rate} hint={`0 to ${LIMITS.rate.max}% per year.`}
        onChange={(v) => onChange('rate', v)} />
      <Field id="tenure" label="Loan tenure" value={values.tenure}
        error={errors.tenure} hint={`Up to ${LIMITS.tenure[values.unit]} ${values.unit}.`}
        onChange={(v) => onChange('tenure', v)}>
        <select aria-label="Tenure unit" value={values.unit}
          onChange={(e) => onChange('unit', e.target.value)}>
          <option value="years">Years</option>
          <option value="months">Months</option>
        </select>
      </Field>
      <div className="actions">
        <button type="submit" className="primary">Calculate</button>
        <button type="button" onClick={onReset}>Reset</button>
      </div>
    </form>
  );
}
