import ExpenseList from "./ExpenseList";
import Stats from "./Stats";
import InputBar from "./InputBar";

export default function MainContent({expenses, onEdit, onDelete, itemToEdit, handleChange, handleSaveChanges}) {
  return (
    <>
      <Stats />
      <InputBar itemToEdit={itemToEdit} handleChange={handleChange} handleSaveChanges={handleSaveChanges}/>
      <ExpenseList expenses={expenses} onDelete={onDelete} onEdit={onEdit}/>
    </>
  );
}
