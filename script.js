
document.addEventListener('DOMContentLoaded', () => {


  const taskInput = document.getElementById('taskInput');
  const addTaskBtn = document.getElementById('addTask');
  const todoList =document.getElementById('todoList');

  loadTask(); 

  function addTask () {
    const task = taskInput.value.trim();

    if (task) {
      createTaskElement(task);

      taskInput.value = '';

      saveTasks();

    } else {
      alert('please enter a task');
    }

  }

  addTaskBtn.addEventListener('click', addTask);



 function createTaskElement (task, completed = false) {
  const listItem = document.createElement('li');
   
  const taskContent = document.createElement('div');
  taskContent.className = 'task-content';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = completed; // Check the checkbox if the task was previously completed

  const taskLabel = document.createElement('span');
  taskLabel.textContent = task;

  listItem.appendChild(checkbox);

  listItem.appendChild(taskLabel);


  // listItem.textContent = task;
  const deleteButton = document.createElement('button');
  deleteButton.textContent = 'delete';
  deleteButton.className ='deleteTask';

  listItem.appendChild(taskContent);
  
  listItem.appendChild(deleteButton);

  todoList.appendChild(listItem);


  //toggle task completion on checkbox click
  checkbox.addEventListener('change', function(){
    taskLabel.style.textDecoration = checkbox.checked ? 'line-through' : 'none';
    saveTasks();
  });


// delete task
  deleteButton.addEventListener('click', function(){
    todoList.removeChild(listItem);
    saveTasks();
  });

  // strike through if task is marked completed
  if (completed) {
    taskLabel.style.textDecoration = 'line-through';
  }
 }

        function saveTasks() {

          let tasks = [];
          todoList.querySelectorAll('li').forEach(function(item) {
            const taskText = item.querySelector('span').textContent;
            const completed = item.querySelector('input[type="checkbox"]').checked;
            tasks.push({ task: taskText, completed: completed });
          });

          localStorage.setItem('tasks', JSON.stringify(tasks));
        }

          function loadTask() {
            const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
            tasks.forEach(function(task){
              createTaskElement(task.task, task.completed);
            });
          }


          
});
