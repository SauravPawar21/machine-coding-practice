import { useState, useEffect } from "react";

function App() {
  // State for storing todos
  const [todos, setTodos] = useState([]);

  // State for input field
  const [input, setInput] = useState("");

  // State to track editing mode
  const [editId, setEditId] = useState(null);

  // Load todos from localStorage on first render
  useEffect(() => {
    const storedTodos = localStorage.getItem("todos");
    if (storedTodos) {
      setTodos(JSON.parse(storedTodos));
    }
  }, []);

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Add or Update Todo
  const handleSubmit = () => {
    if (input.trim() === "") return;

    if (editId !== null) {
      // Update existing todo
      const updatedTodos = todos.map((todo) =>
        todo.id === editId ? { ...todo, text: input } : todo
      );
      setTodos(updatedTodos);
      setEditId(null);
    } else {
      // Add new todo
      const newTodo = {
        id: Date.now(),
        text: input,
        completed: false,
      };
      setTodos([...todos, newTodo]);
    }

    setInput("");
  };

  // Delete Todo
  const deleteTodo = (id) => {
    const filteredTodos = todos.filter((todo) => todo.id !== id);
    setTodos(filteredTodos);
  };

  // Toggle Complete
  const toggleTodo = (id) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updatedTodos);
  };

  // Edit Handler
  const handleEdit = (todo) => {
    setInput(todo.text);
    setEditId(todo.id);
  };

  return (
    <div style={styles.container}>
      <h1>Advanced Todo App</h1>

      <div style={styles.inputSection}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter todo..."
          style={styles.input}
        />
        <button onClick={handleSubmit} style={styles.button}>
          {editId !== null ? "Update" : "Add"}
        </button>
      </div>

      <ul style={styles.list}>
        {todos.map((todo) => (
          <li key={todo.id} style={styles.listItem}>
            <span
              onClick={() => toggleTodo(todo.id)}
              style={{
                ...styles.todoText,
                textDecoration: todo.completed ? "line-through" : "none",
              }}
            >
              {todo.text}
            </span>

            <div>
              <button
                onClick={() => handleEdit(todo)}
                style={styles.editButton}
              >
                Edit
              </button>
              <button
                onClick={() => deleteTodo(todo.id)}
                style={styles.deleteButton}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Simple Inline Styles
const styles = {
  container: {
    maxWidth: "500px",
    margin: "50px auto",
    textAlign: "center",
    fontFamily: "Arial",
  },
  inputSection: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "8px",
  },
  button: {
    padding: "8px 12px",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px",
    borderBottom: "1px solid #ddd",
    paddingBottom: "5px",
  },
  todoText: {
    cursor: "pointer",
  },
  editButton: {
    marginRight: "5px",
    cursor: "pointer",
  },
  deleteButton: {
    cursor: "pointer",
  },
};

export default App;