import ExpenseList from "./ExpenseList";
import Stats from "./Stats";

export default function MainContent({expenses}) {
  return (
    <>
      <Stats />
      <ExpenseList expenses={expenses} />
    </>
  );
}
