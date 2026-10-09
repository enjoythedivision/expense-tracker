export default function ExpenseItem({expense}) {
  return (
    <tr>
      <th scope="row">{expense.title}</th>
      <td>{expense.amount}</td>
      <td>{expense.category}</td>
      <td>{expense.date}</td>
    </tr>
  );
}
