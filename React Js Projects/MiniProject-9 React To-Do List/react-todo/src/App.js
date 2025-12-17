import React from "react";
import "./App.css";
import TodoList from "./components/TodoList";

function App() {
  return (
    <div className="app">
      <div className="todo-wrapper">
        <h1>My React Todo List</h1>
        <TodoList />
      </div>
    </div>
  );
}

export default App;
