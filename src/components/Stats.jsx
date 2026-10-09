export default function Stats({ expenses }) {
  return (
    <div className="stats">
      {expenses.length > 0 ? (
        <>
          <div>
            <h2>Total expenses:</h2>
            <span>
              {expenses.reduce((total, exp) => total + exp.amount, 0)}
            </span>
          </div>
          <div>
            <h2>Number of expenses:</h2>
            <span>{expenses.length}</span>
          </div>
          <div>
            <h2>Avg. expense:</h2>
            <span>
              {(
                expenses.reduce((total, exp) => total + exp.amount, 0) /
                expenses.length
              ).toFixed(2)}
            </span>
          </div>
        </>
      ) : (
        "Start adding expenses to generate stats."
      )}
    </div>
  );
}
