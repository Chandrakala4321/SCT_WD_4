const taskInput = document.getElementById('taskInput');
const taskDateTime = document.getElementById('taskDateTime');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

addTaskBtn.addEventListener('click', addTask);

function addTask() {
    const taskText = taskInput.value.trim();
    const taskTime = taskDateTime.value;

    if(taskText === '') {
        alert('Please enter a task!');
        return;
    }

    const li = document.createElement('li');

    // Checkbox for marking completed
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.addEventListener('change', () => {
        li.classList.toggle('completed');
    });

    // Task information
    const taskInfo = document.createElement('div');
    taskInfo.classList.add('task-info');

    const taskTitle = document.createElement('span');
    taskTitle.textContent = taskText;

    const taskDate = document.createElement('small');
    taskDate.textContent = taskTime ? `Due: ${new Date(taskTime).toLocaleString()}` : '';

    taskInfo.appendChild(taskTitle);
    taskInfo.appendChild(taskDate);

    // Task actions
    const taskActions = document.createElement('div');
    taskActions.classList.add('task-actions');

    const editBtn = document.createElement('button');
    editBtn.textContent = '✎';
    editBtn.addEventListener('click', () => {
        const newTask = prompt('Edit your task:', taskTitle.textContent);
        if(newTask) taskTitle.textContent = newTask;
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '🗑';
    deleteBtn.classList.add('delete-btn');
    deleteBtn.addEventListener('click', () => {
        taskList.removeChild(li);
    });

    taskActions.appendChild(editBtn);
    taskActions.appendChild(deleteBtn);

    li.appendChild(checkbox);
    li.appendChild(taskInfo);
    li.appendChild(taskActions);

    taskList.appendChild(li);

    taskInput.value = '';
    taskDateTime.value = '';
}
