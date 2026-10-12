const API_URL = import.meta.env.VITE_API_URL;

async function getExpenses() {
  const response = await fetch(`${API_URL}/expenses`, {
    method: "GET",
  });

  if (!response.ok) {
    throw new Error("Could not fetch data");
  }

  const data = await response.json();
  return data;
}

async function createExpense(formData) {
  const payload = {
    title: formData.title,
    amount: Number(formData.amount),
    category: formData.category,
    date: formData.date,
  };

  const response = await fetch(`${API_URL}/expenses`, {
    method: "POST",
    body: JSON.stringify(payload),
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Could not create expense");
  }
}

async function updateExpense(id, formData) {
  const payload = {
    id: formData.id,
    title: formData.title,
    amount: Number(formData.amount),
    category: formData.category,
    date: formData.date,
  };

  const response = await fetch(`${API_URL}/expenses/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Could not update expense");
  }
}

async function deleteExpense(id) {
  const response = await fetch(`${API_URL}/expenses/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Could not delete expense");
  }

}

export { getExpenses, createExpense, updateExpense, deleteExpense };
