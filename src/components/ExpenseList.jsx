import ExpenseItem from "./ExpenseItem";

export default function ExpenseList({ expenses, onEdit, onDelete }) {
  return (
    <div className="expense-table-scroll">
    <table>
      <caption>All expenses <span>{expenses.length} entries</span></caption>
      <thead>
        <tr>
          <th scope="col">Title</th>
          <th scope="col">Amount</th>
          <th scope="col">Category</th>
          <th scope="col">Date</th>
          <th scope="col" colSpan={2} className="actions-heading">Actions</th>
        </tr>
      </thead>
      <tbody>
        {expenses.map((exp) => <ExpenseItem key={exp.id} expense={exp} onDelete={onDelete} onEdit={onEdit}/>)}
      </tbody>
    </table>
    </div>
  );
}
