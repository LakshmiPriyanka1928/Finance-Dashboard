import { useState } from "react";
import "./App.css";

function App() {
  const [role, setRole] = useState("viewer");
  const [search, setSearch] = useState("");

  const transactions = [
    { id: 1, date: "2024-03-01", amount: 5000, category: "Salary", type: "income" },
    { id: 2, date: "2024-03-02", amount: 2000, category: "Food", type: "expense" },
    { id: 3, date: "2024-03-03", amount: 1000, category: "Shopping", type: "expense" },
    { id: 4, date: "2024-03-04", amount: 3000, category: "Freelance", type: "income" }
  ];

  const filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  // calculations
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expenses;

  // chart data
  const categoryTotals = {};
  transactions.forEach(t => {
    if (t.type === "expense") {
      categoryTotals[t.category] =
        (categoryTotals[t.category] || 0) + t.amount;
    }
  });

  const highestCategory =
    Object.keys(categoryTotals).length > 0
      ? Object.keys(categoryTotals).reduce((a, b) =>
          categoryTotals[a] > categoryTotals[b] ? a : b
        )
      : "None";

  return (
    <div className="container">
      <h1 className="title">💰 Finance Dashboard</h1>

      {/* top */}
      <div className="top-bar">
        <select onChange={(e) => setRole(e.target.value)}>
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>

        <input
          type="text"
          placeholder="Search category..."
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* cards */}
      <div className="cards">
        <div className="card">
          <h3>Total Balance</h3>
          <p>₹{balance}</p>
        </div>
        <div className="card">
          <h3>Income</h3>
          <p>₹{income}</p>
        </div>
        <div className="card">
          <h3>Expenses</h3>
          <p>₹{expenses}</p>
        </div>
      </div>

      {/* chart */}
      <h2>Spending Chart</h2>
      <div className="chart">
        {Object.entries(categoryTotals).map(([cat, amt]) => (
          <div key={cat} className="bar">
            <span>{cat}</span>
            <div
              className="bar-fill"
              style={{ width: amt / 10 + "px" }}
            >
              ₹{amt}
            </div>
          </div>
        ))}
      </div>

      {/* insights */}
      <h2>Insights</h2>
      <p>Highest Spending: <b>{highestCategory}</b></p>

      {/* transactions */}
      <h2>Transactions</h2>
      <div className="transactions">
        {filtered.map(t => (
          <div key={t.id} className="transaction-item">
            <span>{t.date}</span>
            <span>{t.category}</span>
            <span>₹{t.amount}</span>
            <span>{t.type}</span>
          </div>
        ))}
      </div>

      {/* admin */}
      {role === "admin" && <button className="btn">Add Transaction</button>}
    </div>
  );
}

export default App;