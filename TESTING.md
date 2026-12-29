# QA Test Cases
**Unit** = covered by `npm test`. **Browser** = checked with a scripted headless Chromium run during development (that script is not part of this repo). **Manual** = suggested, not yet run.

| ID | Scenario | Test data (amount, rate, tenure) | Expected result | Status |
|---|---|---|---|---|
| TC01 | Valid input | 500000, 10, 5 years | EMI ₹10,623.52 | Pass (Unit, Browser) |
| TC02 | Empty fields | all blank | Three "required" messages, no result | Pass (Browser) |
| TC03 | Negative amount | -5000 | "cannot be negative" | Pass (Unit, Browser) |
| TC04 | Zero amount | 0 | "greater than zero" | Pass (Unit, Browser) |
| TC05 | Negative rate | -2 | "cannot be negative" | Pass (Unit, Browser) |
| TC06 | Zero rate | 120000, 0, 12 months | EMI ₹10,000.00, interest ₹0.00 | Pass (Unit, Browser) |
| TC07 | Decimal rate | 100000, 8.5, 12 months | EMI ₹8,721.98 | Pass (Unit, Browser) |
| TC08 | Zero tenure | 0 | "greater than zero" | Pass (Unit, Browser) |
| TC09 | Negative tenure | -1 | "cannot be negative" | Pass (Unit, Browser) |
| TC10 | Invalid characters | abc, 1o, 2.5 | Error under each field | Pass (Browser) |
| TC11 | Amount over limit | 999999999 | Limit message | Pass (Browser) |
| TC12 | Maximum values | 100000000, 50, 360 months | Finite result, no NaN | Pass (Unit, Browser) |
| TC13 | Switch unit | 500000, 10, 5: years to months | EMI becomes ₹1,02,513.83 | Pass (Browser) |
| TC14 | Reset | after a result | Fields, errors, results cleared; unit = Years | Pass (Browser) |
| TC15 | Total interest | 500000, 10, 5 years | ₹1,37,411.34 | Pass (Unit, Browser) |
| TC16 | Keyboard submit | press Enter in a field | Result shown | Pass (Browser) |
| TC17 | Narrow screen | 360px width | No horizontal scroll | Pass (Browser) |
| TC20 | Below minimum amount | 999.99 | "at least ₹1,000" | Pass (Unit) |
| TC21 | Leading or trailing decimal point | rate .5 and 8. | Accepted | Pass (Unit) |
| TC18 | Real devices and browsers | Firefox, Safari, Android, iOS | Layout and input work | Manual |
| TC19 | Screen reader | NVDA or VoiceOver | Labels and errors announced | Manual |

