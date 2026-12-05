
import { useState } from "react";
import "./App.css";

function App() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [tenure, setTenure] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const calculateEMI = () => {
    setError("");
    setResult(null);

    const P = Number(amount);
    const annualRate = Number(rate);
    const months = Number(tenure);

    if (!amount.trim() || !rate.trim() || !tenure.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    if (!Number.isFinite(P) || P < 1 || P > 100000000) {
      setError("Enter a loan amount between ₹1 and ₹10 crore.");
      return;
    }

    if (!Number.isFinite(annualRate) || annualRate < 0 || annualRate > 100) {
      setError("Interest rate must be between 0 and 100%.");
      return;
    }

    if (!Number.isInteger(months) || months < 1 || months > 360) {
      setError("Tenure must be between 1 and 360 months.");
      return;
    }

    const monthlyRate = annualRate / 12 / 100;

    let emi;

    if (monthlyRate === 0) {
      emi = P / months;
    } else {
      const factor = Math.pow(1 + monthlyRate, months);
      emi = (P * monthlyRate * factor) / (factor - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - P;

    setResult({
      emi,
      totalInterest,
      totalPayment
    });
  };

  const formatMoney = (value) =>
    value.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2
    });

  return (
    <div className="container">
      <div className="calculator">
        <h1>Loan EMI Calculator</h1>
        <p>Calculate your monthly loan payments</p>

        <label>Loan Amount (₹)</label>
        <input
          type="number"
          placeholder="Enter loan amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <label>Annual Interest Rate (%)</label>
        <input
          type="number"
          placeholder="Enter interest rate"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
        />

        <label>Loan Tenure (Months)</label>
        <input
          type="number"
          placeholder="Enter tenure in months"
          value={tenure}
          onChange={(e) => setTenure(e.target.value)}
        />

        <button onClick={calculateEMI}>
          Calculate EMI
        </button>

        {error && <p className="error">{error}</p>}

        {result && (
          <div className="results">
            <h2>Calculation Results</h2>

            <div className="result-item">
              <span>Monthly EMI</span>
              <strong>{formatMoney(result.emi)}</strong>
            </div>

            <div className="result-item">
              <span>Total Interest</span>
              <strong>{formatMoney(result.totalInterest)}</strong>
            </div>

            <div className="result-item">
              <span>Total Payment</span>
              <strong>{formatMoney(result.totalPayment)}</strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
