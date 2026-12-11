# Loan EMI Calculator

A clean, responsive **Loan EMI (Equated Monthly Installment) Calculator** built with React. Users can input loan parameters, receive real-time validation feedback, and view a complete repayment breakdown.

## Live Demo
- **Preview:** https://zycq3l.csb.app/
- **Sandbox:** https://codesandbox.io/p/sandbox/pensive-field-zycq3l

---

## Features
- **Interactive Inputs:** Configure **Loan Amount**, **Annual Interest Rate (%)**, and **Loan Tenure** (switchable between **Months** and **Years**).
- **Real-Time Input Validation:**
  - Prevents zero, negative, or empty values.
  - Enforces whole numbers for loan tenure.
  - Caps maximum bounds (up to ₹1,00,00,00,000 principal, 100% interest rate, and 50 years / 600 months).
- **Instant Output Breakdown:**
  - **Monthly EMI**
  - **Total Interest Payable**
  - **Total Payment** (Principal + Interest)
- **Edge-Case Handling:** Accurately calculates zero-interest (`0%`) loans without division-by-zero errors.

---

## EMI Calculation Formula

$$\text{EMI} = \frac{P \times r \times (1 + r)^n}{(1 + r)^n - 1}$$

Where:
- **$P$** = Principal Loan Amount
- **$r$** = Monthly Interest Rate ($\text{Annual Rate} \div 12 \div 100$)
- **$n$** = Loan Tenure in Months

*(When $r = 0$, $\text{EMI} = \frac{P}{n}$)*

---

## Tech Stack
- **React 19** (`useState` for state management)
- **CSS3** (Custom responsive card layout)
- **Intl.NumberFormat** (`en-IN` currency formatting)

---

## Project Structure
```text
├── public/
├── src/
│   ├── App.js        # Main calculator component, validation & EMI logic
│   ├── index.js      # React DOM entry point
│   └── styles.css    # Component styling
├── package.json
└── README.md