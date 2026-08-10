/*
//Todo List Practice 1
const todoList = [];

function addTodo() {
  const inputElement = document.querySelector('.js-name-input');
  const name = inputElement.value;
  todoList.push(name);
  console.log(todoList);

  inputElement.value = '';
}
*/


const todoList = [ {
  name: 'make dinner',
  dueDate: '2022-12-22',
}, {
  name: 'wash dishes',
  dueDate: '2022-12-22',
}];

renderTodoList();

// render: to display something on the page (mostrar algo en la página)
// Antes de arrow function
/*
function renderTodoList() {
  let todoListHTML = '';

  todoList.forEach(function(todoObject, index) {
    const { name, dueDate } = todoObject;

    const html = `
      <div>${name}</div>
      <div>${dueDate}</div>
      <button onclick="
        todoList.splice(${index}, 1); 
        renderTodoList();
      " class="delete-todo-button">Delete</button>
    `;
    todoListHTML += html;

  });
  
  document.querySelector('.js-todo-list')
    .innerHTML = todoListHTML;
}
*/

function renderTodoList() {
  let todoListHTML = '';

  todoList.forEach((todoObject, index) => {
    const { name, dueDate } = todoObject;

    /*
    // Antes del add event listener
    const html = `
      <div>${name}</div>
      <div>${dueDate}</div>
      <button onclick="
        todoList.splice(${index}, 1); 
        renderTodoList();
      " class="delete-todo-button">Delete</button>
    `;
    */

    // Despues del add event listener
    const html = `
      <div>${name}</div>
      <div>${dueDate}</div>
      <button class="delete-todo-button js-delete-todo-button">Delete</button>
    `;
    todoListHTML += html;

  });
  
  document.querySelector('.js-todo-list')
    .innerHTML = todoListHTML;

  document.querySelectorAll('.js-delete-todo-button')
    .forEach((deleteButton, index) => {
      deleteButton.addEventListener('click', () => {
        // elimina 1 elemento del arreglo todoList en la posición index (0,1,2,etc.)
        todoList.splice(index, 1); 
        renderTodoList();
      });
    });
}


document.querySelector('.js-add-todo-button').addEventListener('click', () => {
  addTodo();
});


function addTodo() {
  const inputElement = document.querySelector('.js-name-input');
  const name = inputElement.value;

  const dueDateInputElement = document.querySelector('.js-due-date-input');
  const dueDate = dueDateInputElement.value;


  todoList.push({
    //name: name, 
    //dueDate: dueDate
    // shorthand property names (nombres de propiedad abreviados)
    name,
    dueDate
  });

  // console.log(todoList);

  inputElement.value = '';
  
  renderTodoList();
}