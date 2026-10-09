import "./Header.css";

export default function Header() {
  const today = new Date();

  return (
    <header className="expense-header">
      <h1>Expense List</h1>
    </header>
  );
}
