import ExpenseList from "./ExpenseList";
import Stats from "./Stats";
import InputBar from "./InputBar";

export default function MainContent({expenses, onEdit, onDelete}) {
  return (
    <>
      <Stats />
      <InputBar/>
      <ExpenseList expenses={expenses} onDelete={onDelete} onEdit={onEdit} />
    </>
  );
}
