import "./Header.css";

export default function Header({ month, year }) {
  const today = new Date();

  return (
    <header className="expense-header">
      <h1>Expense List</h1>
      <span>{month ?? today.toLocaleString("en-US", { month: "long" })} {year ?? today.getFullYear()}</span>
    </header>
  );
}
