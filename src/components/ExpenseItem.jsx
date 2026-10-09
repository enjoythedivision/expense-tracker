export default function ExpenseItem({ expense }) {

  handleDeleteItem = (id) => {

  };
  handleEditItem = (id) => {
    
  };

  return (
    <tr>
      <th scope="row">{expense.title}</th>
      <td>{expense.amount}</td>
      <td>{expense.category}</td>
      <td>{expense.date}</td>
      <td onClick={() => handleDeleteItem(expense.id)}>Delete</td>
      <td onClick={() => handleEditItem(expense.id)}>Edit</td>
    </tr>
  );
}
