
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://127.0.0.1:8000";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Edit states
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  // GET: Fetch all todos
  const fetchTodos = async () => {
    try {
      const response = await fetch(`${API_URL}/todos`);

      if (!response.ok) {
        throw new Error("Failed to fetch todos");
      }

      const data = await response.json();
      setTodos(data);
    } catch (error) {
      console.error("Error fetching todos:", error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // POST: Create todo
  const addTodo = async (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) return;

    try {
      const response = await fetch(`${API_URL}/todos`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          description,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create todo");
      }

      setTitle("");
      setDescription("");

      fetchTodos();
    } catch (error) {
      console.error("Error creating todo:", error);
    }
  };

  // Start editing
  const startEdit = (todo) => {
    setEditId(todo.id);
    setEditTitle(todo.title);
    setEditDescription(todo.description || "");
  };

  // PUT: Update todo
  const updateTodo = async (id) => {
    try {
      const response = await fetch(`${API_URL}/todos/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: editTitle,
          description: editDescription,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update todo");
      }

      setEditId(null);
      setEditTitle("");
      setEditDescription("");

      fetchTodos();
    } catch (error) {
      console.error("Error updating todo:", error);
    }
  };

  // Update completion status
  const toggleTodo = async (todo) => {
    try {
      const response = await fetch(`${API_URL}/todos/${todo.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          completed: !todo.completed,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update status");
      }

      fetchTodos();
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  // DELETE: Delete todo
  const deleteTodo = async (id) => {
    try {
      const response = await fetch(`${API_URL}/todos/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete todo");
      }

      fetchTodos();
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditId(null);
    setEditTitle("");
    setEditDescription("");
  };

  // Count tasks
  const completedCount = todos.filter(
    (todo) => todo.completed
  ).length;

  const pendingCount = todos.length - completedCount;

  return (
    <div className="container">

      <h1>Todo Application</h1>

      {/* Add Todo Form */}
      <form onSubmit={addTodo}>
        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">Add Todo</button>
      </form>

      {/* Todo Statistics */}
      <div className="stats">
        <p>Total: {todos.length}</p>
        <p>Completed: {completedCount}</p>
        <p>Pending: {pendingCount}</p>
      </div>

      {/* All Todos */}
      <h2>All My Todos</h2>

      {todos.length === 0 ? (
        <p>No todos found. Add your first task!</p>
      ) : (
        todos.map((todo) => (
          <div className="todo" key={todo.id}>

            {editId === todo.id ? (
              // Edit Form
              <div className="edit-form">

                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) =>
                    setEditTitle(e.target.value)
                  }
                />

                <input
                  type="text"
                  value={editDescription}
                  onChange={(e) =>
                    setEditDescription(e.target.value)
                  }
                />

                <button
                  onClick={() => updateTodo(todo.id)}
                >
                  Save Update
                </button>

                <button onClick={cancelEdit}>
                  Cancel
                </button>

              </div>
            ) : (
              // Display Todo
              <>
                <h3 className={todo.completed ? "completed" : ""}>
                  {todo.title}
                </h3>

                <p>{todo.description}</p>

                <p>
                  Status: {todo.completed ? "Completed" : "Pending"}
                </p>

                <button onClick={() => toggleTodo(todo)}>
                  {todo.completed ? "Mark Pending" : "Complete"}
                </button>

                <button onClick={() => startEdit(todo)}>
                  Edit
                </button>

                <button onClick={() => deleteTodo(todo.id)}>
                  Delete
                </button>
              </>
            )}

          </div>
        ))
      )}

    </div>
  );
}

export default App;
