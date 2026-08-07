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
function renderTodoList() {
  let todoListHTML = '';
  
  for (let i = 0; i < todoList.length; i++) {
    const todoObject = todoList[i];

    // const name = todoObject.name;
    //const dueDate = todoObject.dueDate;

    const { name, dueDate } = todoObject;

    const html = `
      <div>${name}</div>
      <div>${dueDate}</div>
      <button onclick="
        todoList.splice(${i}, 1); 
        renderTodoList();
      " class="delete-todo-button">Delete</button>
    `;
    todoListHTML += html;
  }
  
  //console.log(todoListHTML);
  
  document.querySelector('.js-todo-list')
    .innerHTML = todoListHTML;
}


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