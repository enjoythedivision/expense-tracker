import ExpenseList from "./ExpenseList";
import Stats from "./Stats";
import InputBar from "./InputBar";

export default function MainContent({expenses, onEdit, onDelete, formData, handleChange, handleSaveChanges}) {
  return (
    <main>
      <Stats expenses={expenses}/>
      <InputBar formData={formData} handleChange={handleChange} handleSaveChanges={handleSaveChanges}/>
      <ExpenseList expenses={expenses} onDelete={onDelete} onEdit={onEdit}/>
    </main>
  );
}
