import { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import MainContent from "./components/MainContent";
import {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
} from "./utils/api.js";

function App() {
  const [expenses, setExpenses] = useState([]);

  const [formData, setFormData] = useState({
    id: null,
    title: "",
    amount: "",
    category: "",
    date: "",
  });

  useEffect(() => {
    async function loadExpenses() {
      try {
        const data = await getExpenses();
        setExpenses(data);
      } catch (error) {
        console.error(error);
      }
    }
    loadExpenses();
  }, []);

  const handleDeleteItem = async (id) => {
    try {
      await deleteExpense(id);

      const data = await getExpenses();
      setExpenses(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleEditItem = (id) => {
    const item = expenses.find((exp) => exp.id === id);
    if (item) {
      setFormData({ ...item });
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.name === "amount" ? Number(e.target.value) : e.target.value,
    });
  };

  const handleSaveChanges = async (e) => {
    e.preventDefault();

    try {
      if (formData.id !== null) {
        await updateExpense(formData.id, formData);
      } else {
        await createExpense(formData);
      }

      const data = await getExpenses();
      setExpenses(data);

      setFormData({
        id: null,
        title: "",
        amount: "",
        category: "",
        date: "",
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <Header />
      <MainContent
        expenses={expenses}
        onEdit={handleEditItem}
        onDelete={handleDeleteItem}
        formData={formData}
        handleChange={handleChange}
        handleSaveChanges={handleSaveChanges}
      />
    </>
  );
}

export default App;
