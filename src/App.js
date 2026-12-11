import React, { useState } from "react";
import "./styles.css";

export default function App() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("60");
  const [tenureType, setTenureType] = useState("months"); // 'months' or 'years'

  // Input Validation
  const validateInputs = () => {
    const errors = {};
    const p = parseFloat(amount);
    const r = parseFloat(rate);
    const t = parseFloat(tenure);

    if (!amount || isNaN(p) || p <= 0) {
      errors.amount = "Enter a valid loan amount greater than 0.";
    } else if (p > 1000000000) {
      errors.amount = "Loan amount cannot exceed 1,000,000,000.";
    }

    if (rate === "" || isNaN(r) || r < 0 || r > 100) {
      errors.rate = "Enter an interest rate between 0% and 100%.";
    }

    if (!tenure || isNaN(t) || t <= 0 || !Number.isInteger(t)) {
      errors.tenure = "Enter a valid whole number for tenure.";
    } else if (tenureType === "years" && t > 50) {
      errors.tenure = "Tenure cannot exceed 50 years.";
    } else if (tenureType === "months" && t > 600) {
      errors.tenure = "Tenure cannot exceed 600 months.";
    }

    return errors;
  };

  const errors = validateInputs();
  const isValid = Object.keys(errors).length === 0;

  // EMI Calculation
  const calculateEMI = () => {
    if (!isValid) return { emi: 0, totalInterest: 0, totalPayable: 0 };

    const principal = parseFloat(amount);
    const months =
      tenureType === "years" ? parseInt(tenure, 10) * 12 : parseInt(tenure, 10);
    const annualRate = parseFloat(rate);

    if (annualRate === 0) {
      const emi = principal / months;
      return { emi, totalInterest: 0, totalPayable: principal };
    }

    const monthlyRate = annualRate / 12 / 100;
    const factor = Math.pow(1 + monthlyRate, months);
    const emi = (principal * monthlyRate * factor) / (factor - 1);
    const totalPayable = emi * months;
    const totalInterest = totalPayable - principal;

    return { emi, totalInterest, totalPayable };
  };

  const { emi, totalInterest, totalPayable } = calculateEMI();

  const formatCurrency = (val) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(val);

  return (
    <div className="container">
      <div className="calculator-card">
        <h2>Loan EMI Calculator</h2>

        <div className="input-group">
          <label htmlFor="amount">Loan Amount (₹)</label>
          <input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="e.g., 500000"
          />
          {errors.amount && <span className="error">{errors.amount}</span>}
        </div>

        <div className="input-group">
          <label htmlFor="rate">Annual Interest Rate (%)</label>
          <input
            id="rate"
            type="number"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="e.g., 8.5"
          />
          {errors.rate && <span className="error">{errors.rate}</span>}
        </div>

        <div className="input-group">
          <label htmlFor="tenure">Loan Tenure</label>
          <div className="tenure-row">
            <input
              id="tenure"
              type="number"
              value={tenure}
              onChange={(e) => setTenure(e.target.value)}
              placeholder="e.g., 60"
            />
            <select
              value={tenureType}
              onChange={(e) => setTenureType(e.target.value)}
            >
              <option value="months">Months</option>
              <option value="years">Years</option>
            </select>
          </div>
          {errors.tenure && <span className="error">{errors.tenure}</span>}
        </div>

        <div className="results-box">
          <div className="result-item highlight">
            <span>Monthly EMI</span>
            <strong>{isValid ? formatCurrency(emi) : "—"}</strong>
          </div>
          <div className="result-item">
            <span>Total Interest</span>
            <strong>{isValid ? formatCurrency(totalInterest) : "—"}</strong>
          </div>
          <div className="result-item">
            <span>Total Payment</span>
            <strong>{isValid ? formatCurrency(totalPayable) : "—"}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}