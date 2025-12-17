const todoInput = document.getElementById('todoInput');
const addTodoButton = document.getElementById('addTodoButton');
const todoList = document.getElementById('todoList');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

function renderTodos() {
  todoList.innerHTML = '';
  todos.forEach((todo, index) => {
    const listItem = document.createElement('li');
    listItem.className = todo.completed ? 'completed' : '';

    listItem.innerHTML = `
      <span>${todo.text}</span>
      <div class="actions">
        <button class="complete">✔</button>
        <button class="delete">✖</button>
      </div>
    `;

    listItem.querySelector('.complete').addEventListener('click', () => {
      todos[index].completed = !todos[index].completed;
      saveTodos();
      renderTodos();
    });

    listItem.querySelector('.delete').addEventListener('click', () => {
      todos.splice(index, 1);
      saveTodos();
      renderTodos();
    });

    todoList.appendChild(listItem);
  });
}

function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

addTodoButton.addEventListener('click', () => {
  const text = todoInput.value.trim();
  if (text !== '') {
    todos.push({ text, completed: false });
    saveTodos();
    renderTodos();
    todoInput.value = '';
  }
});

todoInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addTodoButton.click();
  }
});

renderTodos();
