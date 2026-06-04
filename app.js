let tasks = JSON.parse(localStorage.getItem('tasks')) || []

const taskTitleInput = document.getElementById('task-title-input');
const taskContentInput = document.getElementById('task-content-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const taskContainer = document.getElementById('task-container');

// function viewTasks() {
//     taskList.innerHTML = ''

//     // if(tasks.length === 0) return 

//     tasks?.forEach(task => {
//         const li = document.createElement('li')
//         li.innerHTML = `
//             <div class="li-container" onClick="toggleComplete(${task.id})">
//                 <span class="task-content">${task.content} ${task.completed ? `<span>&check;</span>`: ``}</span>
//                 <button class="delete-btn" onClick="deleteButton(${task.id})">Delete</button>
//             </div>
//         `;

//         const element = document.querySelector('.li-container');
        
//         taskList.appendChild(li);

//     });
//     localStorage.setItem('tasks', JSON.stringify(tasks));
// };



// ****** 3rd June -> Optimisation of viewTasksFunction ******
function viewTasks() {
    taskList.innerHTML = ''

    tasks?.forEach(task => {
        const li = document.createElement('li')

        const container = document.createElement('div')
        container.className = 'li-container';

        const taskWrapper = document.createElement('div')
        taskWrapper.className = 'task-wrapper'

        const taskTitle = document.createElement('div')
        taskTitle.className = 'task-title'
        taskTitle.textContent = task.title

        const taskContent = document.createElement('div')
        taskContent.className = 'task-content'
        taskContent.textContent = task.content
        if(task.completed) {
            taskContent.textContent += `  \u2713`
        }

        const deleteBtn = document.createElement('button')
        deleteBtn.textContent = 'Delete'
        // deleteBtn.className = 'delete-btn'
        deleteBtn.setAttribute('id', 'delete-btn')

        taskWrapper.appendChild(taskTitle)
        taskWrapper.appendChild(taskContent)
        container.appendChild(taskWrapper)
        container.appendChild(deleteBtn)

        li.appendChild(container)

        container.addEventListener('click', () => {
            toggleComplete(task.id)
        })

        deleteBtn.addEventListener('click', e => {
            e.stopPropagation();
            deleteButton(task.id);
        })

        const element = document.querySelector('.li-container');
        taskList.appendChild(li);
    });

    localStorage.setItem('tasks', JSON.stringify(tasks))
}

addBtn?.addEventListener('click', () => {
    if(taskContentInput.value.trim() === '') return;

    const newTask = {
        id: Date.now(),
        title: taskTitleInput.value,
        content: taskContentInput.value,
        completed: false
    }

    tasks.push(newTask)
    taskTitleInput.value = ''
    taskContentInput.value = ''
    viewTasks()
});

window.toggleComplete = function(id) {
    tasks = tasks.map(task => {
        console.log(task.id);
        
        if(task.id == id) {
            return {...task, completed: !task.completed}
        }
        return task;
    })

    viewTasks();
}

window.deleteButton = function(id) {
    // event.stopPropagation()
    tasks = tasks.filter(task => task.id !== id)
    viewTasks();
}


viewTasks();