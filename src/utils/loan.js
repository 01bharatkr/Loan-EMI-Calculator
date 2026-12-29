export const LIMITS = {
  amount: { min: 1000, max: 100000000 }, // ₹1,000 to ₹10 crore
  rate: { max: 50 },                   // % per year
  tenure: { months: 360, years: 30 },
};

// Returns an error message, or '' when the text is a usable number.
function checkNumber(text, label, pattern, formatHint) {
  const value = text.trim();
  if (value === '') return `${label} is required.`;
  if (value.startsWith('-')) return `${label} cannot be negative.`;
  if (!pattern.test(value)) return formatHint;
  return '';
}

export function validateAmount(text) {
  const error = checkNumber(text, 'Loan amount', /^(\d+(\.\d{0,2})?|\.\d{1,2})$/,
    'Use digits only (no commas or symbols), with up to 2 decimals.');
  if (error) return error;
  const n = Number(text);
  if (n <= 0) return 'Loan amount must be greater than zero.';
  if (n < LIMITS.amount.min) return 'Loan amount must be at least ₹1,000.';
  if (n > LIMITS.amount.max) return 'Loan amount cannot exceed ₹10,00,00,000.';
  return '';
}

export function validateRate(text) {
  const error = checkNumber(text, 'Interest rate', /^(\d+(\.\d{0,3})?|\.\d{1,3})$/,
    'Enter a number with up to 3 decimals, for example 8.5.');
  if (error) return error;
  if (Number(text) > LIMITS.rate.max) return `Interest rate cannot exceed ${LIMITS.rate.max}%.`;
  return '';
}

export function validateTenure(text, unit) {
  const error = checkNumber(text, 'Loan tenure', /^\d+$/, `Enter a whole number of ${unit}.`);
  if (error) return error;
  const n = Number(text);
  if (n <= 0) return 'Loan tenure must be greater than zero.';
  if (n > LIMITS.tenure[unit]) return `Loan tenure cannot exceed ${LIMITS.tenure[unit]} ${unit}.`;
  return '';
}

export function validateLoan({ amount, rate, tenure, unit }) {
  return {
    amount: validateAmount(amount),
    rate: validateRate(rate),
    tenure: validateTenure(tenure, unit),
  };
}

export const toMonths = (tenure, unit) => (unit === 'years' ? tenure * 12 : tenure);

// Reducing-balance EMI. Values stay unrounded; rounding happens only on display.
export function calculateEmi(principal, annualRate, months) {
  const r = annualRate / 12 / 100;
  let emi;
  if (r === 0) {
    emi = principal / months;
  } else {
    const growth = Math.pow(1 + r, months);
    emi = (principal * r * growth) / (growth - 1);
  }
  const totalPayment = emi * months;
  // Math.max removes tiny negative floating-point leftovers at 0% interest.
  const totalInterest = Math.max(0, totalPayment - principal);
  return { principal, months, emi, totalInterest, totalPayment };
}

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
export const formatINR = (n) => inr.format(n);
