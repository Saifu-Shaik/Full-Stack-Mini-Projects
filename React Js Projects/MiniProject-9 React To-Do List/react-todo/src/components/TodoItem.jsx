import React from "react";

function TodoItem({ todo, index, toggleComplete, deleteTodo }) {
  return (
    <div className="todo-item">
      <span
        onClick={() => toggleComplete(index)}
        className={todo.completed ? "completed" : ""}
      >
        {todo.text}
      </span>
      <button className="complete" onClick={() => toggleComplete(index)}>
        ✓
      </button>
      <button className="delete" onClick={() => deleteTodo(index)}>
        ✕
      </button>
    </div>
  );
}

export default TodoItem;
