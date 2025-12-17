// Load tasks from localStorage when page loads
window.onload = function () {
  displayTasks();
};

// Add task and store in localStorage
function addTask() {
  let taskInput = document.getElementById("taskInput");
  let error = document.getElementById("error");

  if (taskInput.value === "") {
    error.innerText = "Task cannot be empty";
    return;
  }

  error.innerText = "";

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(taskInput.value);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  taskInput.value = "";
  displayTasks();
}

// Display tasks using DOM
function displayTasks() {
  let taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach(task => {
    let li = document.createElement("li");
    li.innerText = task;
    taskList.appendChild(li);
  });
}

// Fetch external data with error handling
async function loadSampleTasks() {
  let error = document.getElementById("error");

  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");

    if (!response.ok) {
      throw new Error("API Error");
    }

    let data = await response.json();

    data.forEach(item => {
      let li = document.createElement("li");
      li.innerText = item.title;
      document.getElementById("taskList").appendChild(li);
    });

  } catch (err) {
    error.innerText = "Failed to load tasks from API";
  }
}
