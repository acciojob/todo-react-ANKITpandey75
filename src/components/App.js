import React, { useState } from "react";
import Todo from "./Todo";
import "../styles/App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  const addTodo = () => {
    const trimmedTask = task.trim();

    if (!trimmedTask) return;

    setTodos([...todos, { id: Date.now(), text: trimmedTask }]);
    setTask("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") addTodo();
  };

  return (
    <main className="app">
      <h1>To-Do List</h1>

      <section className="todo-form">
        <input
          type="text"
          value={task}
          placeholder="Enter a task"
          onChange={(event) => setTask(event.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="New todo task"
        />
        <button onClick={addTodo}>Add Todo</button>
      </section>

      <Todo todos={todos} onDelete={deleteTodo} />
    </main>
  );
}

export default App;
