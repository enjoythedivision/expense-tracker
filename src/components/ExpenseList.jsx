import ExpenseItem from "./ExpenseItem";

export default function ExpenseList({ expenses, onEdit, onDelete }) {
  return (
    <table>
      <thead>
        <tr>
          <th scope="col">Title</th>
          <th scope="col">Amount</th>
          <th scope="col">Category</th>
          <th scope="col">Date</th>
        </tr>
        {expenses.map((exp) => <ExpenseItem key={exp.id} expense={exp} onDelete={onDelete} onEdit={onEdit}/>)}
      </thead>
    </table>
  );
}
