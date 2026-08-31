import { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([
    {
      id: 1,
      description: "Learn React basics",
      completed: true
    },
    {
      id: 2,
      description: "Build Todo application",
      completed: false
    },
    {
      id: 3,
      description: "Practice React hooks",
      completed: false
    }
  ]);

  const [newTodo, setNewTodo] = useState("");
  const [filter, setFilter] = useState("all");

  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  // Add Todo
  const addTodo = () => {
    const todo = {
      id: Date.now(),
      description: newTodo,
      completed: false
    };

    setTodos([...todos, todo]);
    setNewTodo("");
  };

  // Start Editing
  const startEditing = (todo) => {
    setEditingId(todo.id);
    setEditingText(todo.description);
  };

  // Cancel Editing
  const cancelEditing = () => {
    setEditingId(null);
    setEditingText("");
  };

  // Confirm Editing
  const confirmEditing = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              description: editingText
            }
          : todo
      )
    );

    setEditingId(null);
    setEditingText("");
  };

  // Mark Todo as Completed
  const completeTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: true
            }
          : todo
      )
    );
  };

  // Delete Todo
  const deleteTodo = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this todo?"
    );

    if (!confirmed) {
      return;
    }

    setTodos(
      todos.filter((todo) => todo.id !== id)
    );
  };

  // Filter Todos
  const getFilteredTodos = () => {
    let filteredTodos = [...todos];

    if (filter === "completed") {
      filteredTodos = filteredTodos.filter(
        (todo) => todo.completed
      );
    }

    if (filter === "pending") {
      filteredTodos = filteredTodos.filter(
        (todo) => !todo.completed
      );
    }

    if (filter === "all") {
      filteredTodos.sort(
        (a, b) =>
          Number(b.completed) - Number(a.completed)
      );
    }

    return filteredTodos;
  };

  const filteredTodos = getFilteredTodos();

  return (
    <div className="app">
      <div className="todo-container">

        <h1>Todo List</h1>

        {/* Add Todo */}
        <div className="add-todo">
          <input
            type="text"
            value={newTodo}
            placeholder="Enter todo description"
            onChange={(event) =>
              setNewTodo(event.target.value)
            }
          />

          <button onClick={addTodo}>
            Add
          </button>
        </div>

        {/* Todo List */}
        <div className="todo-list">

          {filteredTodos.length === 0 ? (
            <p className="no-todo">
              No todo is available
            </p>
          ) : (
            filteredTodos.map((todo) => (

              <div
                className={`todo-item ${
                  todo.completed
                    ? "completed"
                    : ""
                }`}
                key={todo.id}
              >

                {editingId === todo.id ? (

                  <div className="edit-container">

                    <input
                      type="text"
                      value={editingText}
                      onChange={(event) =>
                        setEditingText(
                          event.target.value
                        )
                      }
                    />

                    <div className="edit-actions">

                      <button
                        className="cancel-button"
                        onClick={cancelEditing}
                      >
                        Cancel
                      </button>

                      <button
                        className="confirm-button"
                        onClick={() =>
                          confirmEditing(todo.id)
                        }
                      >
                        Confirm
                      </button>

                    </div>

                  </div>

                ) : (

                  <>
                    <div className="todo-content">

                      <input
                        type="checkbox"
                        checked={todo.completed}
                        disabled={todo.completed}
                        onChange={() =>
                          completeTodo(todo.id)
                        }
                      />

                      <span>
                        {todo.description}
                      </span>

                    </div>

                    <div className="todo-actions">

                      {!todo.completed && (
                        <button
                          className="edit-button"
                          onClick={() =>
                            startEditing(todo)
                          }
                        >
                          Edit
                        </button>
                      )}

                      {todo.completed && (
                        <button
                          className="delete-button"
                          onClick={() =>
                            deleteTodo(todo.id)
                          }
                        >
                          Delete
                        </button>
                      )}

                    </div>
                  </>
                )}

              </div>

            ))
          )}

        </div>

        {/* Filters */}
        {todos.length > 0 && (

          <div className="filters">

            <button
              className={
                filter === "all"
                  ? "filter active"
                  : "filter"
              }
              onClick={() =>
                setFilter("all")
              }
            >
              All
            </button>

            <button
              className={
                filter === "pending"
                  ? "filter active"
                  : "filter"
              }
              onClick={() =>
                setFilter("pending")
              }
            >
              Pending
            </button>

            <button
              className={
                filter === "completed"
                  ? "filter active"
                  : "filter"
              }
              onClick={() =>
                setFilter("completed")
              }
            >
              Completed
            </button>

          </div>

        )}

      </div>
    </div>
  );
}

export default App;