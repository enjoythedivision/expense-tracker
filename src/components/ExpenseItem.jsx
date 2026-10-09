export default function ExpenseItem({ expense, onEdit, onDelete }) {

  return (
    <tr>
      <th scope="row">{expense.title}</th>
      <td className="expense-amount">{Number(expense.amount).toFixed(2)}</td>
      <td>{expense.category}</td>
      <td>{expense.date}</td>
      <td className="expense-action"><button type="button" className="text-button delete-button" onClick={() => onDelete(expense.id)} aria-label={`Delete ${expense.title}`}>Delete</button></td>
      <td className="expense-action"><button type="button" className="text-button" onClick={() => onEdit(expense.id)} aria-label={`Edit ${expense.title}`}>Edit</button></td>
    </tr>
  );
}
