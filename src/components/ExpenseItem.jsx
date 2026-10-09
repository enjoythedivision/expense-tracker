export default function ExpenseItem({ expense, onEdit, onDelete }) {

  return (
    <tr>
      <th scope="row">{expense.title}</th>
      <td>{expense.amount}</td>
      <td>{expense.category}</td>
      <td>{expense.date}</td>
      <td onClick={() => onDelete(expense.id)}>Delete</td>
      <td onClick={() => onEdit(expense.id)}>Edit</td>
    </tr>
  );
}
