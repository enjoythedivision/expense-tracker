import { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import MainContent from "./components/MainContent";

function App() {
  const [expenses, setExpenses] = useState([
    {
      id: 1,
      title: "Coffee",
      amount: 3.5,
      category: "Food",
      date: "2026-10-01",
    },
    {
      id: 2,
      title: "Groceries",
      amount: 42.8,
      category: "Food",
      date: "2026-10-02",
    },
    {
      id: 3,
      title: "Bus ticket",
      amount: 1.8,
      category: "Transport",
      date: "2026-10-02",
    },
    {
      id: 4,
      title: "Gas",
      amount: 55,
      category: "Transport",
      date: "2026-10-03",
    },
    {
      id: 5,
      title: "T-shirt",
      amount: 18.99,
      category: "Shopping",
      date: "2026-10-04",
    },
    {
      id: 6,
      title: "Lunch",
      amount: 12.5,
      category: "Food",
      date: "2026-10-05",
    },
    {
      id: 7,
      title: "Cinema",
      amount: 9,
      category: "Entertainment",
      date: "2026-10-05",
    },
    {
      id: 8,
      title: "Netflix",
      amount: 10.99,
      category: "Entertainment",
      date: "2026-10-06",
    },
    {
      id: 9,
      title: "Phone case",
      amount: 14.5,
      category: "Shopping",
      date: "2026-10-06",
    },
    {
      id: 10,
      title: "Breakfast",
      amount: 6.2,
      category: "Food",
      date: "2026-10-07",
    },
    {
      id: 11,
      title: "Taxi",
      amount: 11.4,
      category: "Transport",
      date: "2026-10-07",
    },
    {
      id: 12,
      title: "Books",
      amount: 27.6,
      category: "Shopping",
      date: "2026-10-08",
    },
    {
      id: 13,
      title: "Gym membership",
      amount: 30,
      category: "Health",
      date: "2026-10-08",
    },
    {
      id: 14,
      title: "Pharmacy",
      amount: 8.75,
      category: "Health",
      date: "2026-10-09",
    },
    {
      id: 15,
      title: "Dinner",
      amount: 24.3,
      category: "Food",
      date: "2026-10-09",
    },
    {
      id: 16,
      title: "Shoes",
      amount: 64.99,
      category: "Shopping",
      date: "2026-09-28",
    },
    {
      id: 17,
      title: "Train ticket",
      amount: 22,
      category: "Transport",
      date: "2026-09-25",
    },
    {
      id: 18,
      title: "Spotify",
      amount: 7.99,
      category: "Entertainment",
      date: "2026-09-20",
    },
    {
      id: 19,
      title: "Supermarket",
      amount: 51.35,
      category: "Food",
      date: "2026-09-18",
    },
    {
      id: 20,
      title: "Haircut",
      amount: 15,
      category: "Other",
      date: "2026-09-15",
    },
    {
      id: 21,
      title: "Coffee with friends",
      amount: 8.4,
      category: "Food",
      date: "2026-08-30",
    },
    {
      id: 22,
      title: "Headphones",
      amount: 39.99,
      category: "Shopping",
      date: "2026-08-22",
    },
    {
      id: 23,
      title: "Doctor visit",
      amount: 40,
      category: "Health",
      date: "2026-08-15",
    },
    {
      id: 24,
      title: "Parking",
      amount: 5,
      category: "Transport",
      date: "2026-08-12",
    },
    {
      id: 25,
      title: "Concert ticket",
      amount: 35,
      category: "Entertainment",
      date: "2026-08-05",
    },
  ]);

  useEffect(() => {
    getExpenses();
  }, []);

  async function getExpenses() {
    const response = await fetch("http://localhost:5158/expenses", {
      method: "GET",
    });

    if (!response.ok) {
      throw new Error("Could not fetch data");
    }

    const data = await response.json();
    setExpenses(data);
  }

  async function createExpense(formData) {
    const payload = {
      title: formData.title,
      amount: Number(formData.amount),
      category: formData.category,
      date: formData.date,
    };

    const response = await fetch("http://localhost:5158/expenses", {
      method: "POST",
      body: JSON.stringify(payload),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Could not create expense");
    }

    getExpenses();
  }

  async function updateExpense(id) {
    const payload = {
      id: formData.id,
      title: formData.title,
      amount: Number(formData.amount),
      category: formData.category,
      date: formData.date,
    };

    const response = await fetch(`http://localhost:5158/expenses/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Could not update expense");
    }

    getExpenses();
  }

  async function deleteExpense(id) {
    const response = await fetch(`http://localhost:5158/expenses/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Could not delete expense");
    }

    getExpenses();
  }

  const [formData, setFormData] = useState({
    id: null,
    title: "",
    amount: "",
    category: "",
    date: "",
  });

  const handleDeleteItem = (id) => {
    deleteExpense(id);
  };

  const handleEditItem = (id) => {
    const item = expenses.find((exp) => exp.id === id);
    if (item) {
    setFormData({...item});
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.name === "amount" ? Number(e.target.value) : e.target.value,
    });
  };

  const handleSaveChanges = (e) => {
    e.preventDefault();
    if (formData.id !== null) {
      updateExpense(formData.id);
    } else {
      createExpense(formData);
    }

    setFormData({
      id: null,
      title: "",
      amount: "",
      category: "",
      date: "",
    });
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
