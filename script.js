// Load tasks from LocalStorage on startup
window.onload = loadTasks;

function addTask() {
    let input = document.getElementById("taskInput");
    if (input.value === "") return;

    let taskList = document.getElementById("taskList");
    createTaskElement(input.value);
    
    saveTask(input.value);
    input.value = "";
}

function createTaskElement(text) {
    let li = document.createElement("li");
    li.innerHTML = `${text} <button class="delete-btn" onclick="removeTask(this)">X</button>`;
    document.getElementById("taskList").appendChild(li);
}

function saveTask(task) {
    let tasks = localStorage.getItem("tasks") ? JSON.parse(localStorage.getItem("tasks")) : [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function removeTask(element) {
    let taskText = element.parentElement.innerText.replace(" X", "");
    element.parentElement.remove();
    
    let tasks = JSON.parse(localStorage.getItem("tasks"));
    let filteredTasks = tasks.filter(t => t !== taskText);
    localStorage.setItem("tasks", JSON.stringify(filteredTasks));
}

function loadTasks() {
    let tasks = localStorage.getItem("tasks") ? JSON.parse(localStorage.getItem("tasks")) : [];
    tasks.forEach(task => createTaskElement(task));
}