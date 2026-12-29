# Loan EMI Calculator

A React app that calculates monthly EMI, total interest and total payment for a loan in rupees.

## Features
- Amount, interest rate and tenure (months or years) inputs
- Field-level validation and Reset
- Principal vs interest breakdown
- Responsive layout

## Run Locally
Needs Node.js 22.12 or later.

    npm install
    npm run dev      # open the URL shown in the terminal
    npm test         # unit tests

## Calculation
Reducing-balance formula: `EMI = P × r × (1+r)^n / ((1+r)^n − 1)`, where r is the annual rate / 1200 and n is the number of months. At 0% interest, `EMI = P / n`.

Example: ₹5,00,000 at 10% for 5 years gives an EMI of ₹10,623.52 and total interest of ₹1,37,411.34.

## Validation
| Field | Rules |
|---|---|
| Loan amount | ₹1,000 to ₹10,00,00,000, up to 2 decimals |
| Interest rate | 0 to 50%, up to 3 decimals |
| Tenure | Whole number, up to 360 months or 30 years |

All fields are required. Commas, symbols and negative values are rejected.

## Testing
See [TESTING.md](TESTING.md) for test cases and their status.
