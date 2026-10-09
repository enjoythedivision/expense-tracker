export default function InputBar({
  formData,
  handleChange,
  handleSaveChanges,
}) {
  return (
    <form className="expense-form" onSubmit={handleSaveChanges}>
      <label htmlFor="expense-title">
        Name
        <input
          id="expense-title"
          type="text"
          name="title"
          placeholder="Name"
          required
          maxLength={100}
          value={formData ? formData.title : ""}
          onChange={handleChange}
        />
      </label>
      <label htmlFor="expense-amount">
        Amount
        <input
          id="expense-amount"
          type="number"
          required
          min={0.01}
          name="amount"
          step={0.01}
          placeholder="Amount"
          value={formData ? formData.amount : ""}
          onChange={handleChange}
        />
      </label>
      <label htmlFor="expense-category">
        Category
        <input
          id="expense-category"
          type="text"
          name="category"
          required
          placeholder="Category"
          value={formData ? formData.category : ""}
          onChange={handleChange}
        />
      </label>
      <label htmlFor="expense-date">
        Date
        <input
          id="expense-date"
          type="date"
          required
          name="date"
          placeholder="Date"
          value={formData ? formData.date : ""}
          onChange={handleChange}
        />
      </label>
      <button>{formData.id !== null ? "Save changes" : "Add item"}</button>{" "}
    </form>
  );
}
