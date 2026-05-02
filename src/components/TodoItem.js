import React from "react";

function TodoItem({ todo, deleteTodo, toggleComplete }) {
  return (
    <div>
      <span
        onClick={() => toggleComplete(todo.id)}
        style={{
          textDecoration: todo.completed ? "line-through" : "none",
          cursor: "pointer",
        }}
      >
        {todo.text}
      </span>

      <p style={{ fontSize: "12px", color: "gray" }}>
        {todo.time}
      </p>

      <button onClick={() => deleteTodo(todo.id)}>❌</button>
    </div>
  );
}

export default TodoItem;