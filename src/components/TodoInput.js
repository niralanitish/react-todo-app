import React, { useState } from "react";

function TodoInput({ addTodo }) {
  const [text, setText] = useState("");
  const [time, setTime] = useState("");

  const handleAdd = () => {
    if (text.trim() === "") return;

    addTodo(text, time);
    setText("");
    setTime("");
  };

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter task..."
      />

      <input
        type="datetime-local"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default TodoInput;