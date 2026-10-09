export default function InputBar({itemToEdit, handleChange, handleSaveChanges}) {
  return (
    <form onSubmit={handleSaveChanges}>
      <input type="text" name="title" placeholder="Name" value={itemToEdit ? itemToEdit.title : ""} onChange={handleChange}/>
      <input type="text" name="amount" placeholder="Amount" value={itemToEdit ? itemToEdit.amount : ""} onChange={handleChange}/>
      <input type="text" name="category" placeholder="Category" value={itemToEdit ? itemToEdit.category : ""} onChange={handleChange}/>
      <input type="text" name="date" placeholder="Date" value={itemToEdit ? itemToEdit.date : ""} onChange={handleChange}/>
      <button>{itemToEdit ? "Save changes" : "Add item"}</button>
    </form>
  );
}
