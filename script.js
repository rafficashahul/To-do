const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const listContainer = document.querySelector("#list-container");
const showCompletedEl = document.querySelector("#show-completed");

let tasks = [];
let filters = { showCompleted: false };

// LocalStorage
const saveTasksToStorage = () =>
  localStorage.setItem("tasks", JSON.stringify(tasks));

// Toggle show completed
showCompletedEl.addEventListener("change", (e) => {
  filters.showCompleted = e.target.checked;
  renderPage();
});

// Add new task
taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(taskForm);
  const userInput = formData.get("task-input");
  if (!userInput) {
    return alert("input can't be empty");
  }

  tasks.push({
    timestamp: new Date(),
    task: userInput,
    completed: false,
  });

  saveTasksToStorage();
  renderPage();
});

// Checkbox for completing task
const completeTaskInput = (task) => {
  const inputElement = document.createElement("input");
  inputElement.type = "checkbox";
  inputElement.checked = task.completed;

  inputElement.addEventListener("change", (e) => {
    task.completed = e.target.checked;
    saveTasksToStorage();
    renderPage();
  });

  return inputElement;
};

// Delete button
const deleteTaskButton = (task) => {
  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("delete-button");
  deleteBtn.textContent = "Delete";

  deleteBtn.addEventListener("click", () => {
    const taskIndex = tasks.indexOf(task);

    if (taskIndex >= 0) {
      tasks.splice(taskIndex, 1);
      saveTasksToStorage();
      renderPage();
    }
  });

  return deleteBtn;
};

// Edit button
const editTaskButton = (task, taskName) => {
  const editBtn = document.createElement("button");
  editBtn.classList.add("edit-button");
  editBtn.textContent = "Edit";

  editBtn.addEventListener("click", () => {
    taskName.readOnly = !taskName.readOnly;

    editBtn.textContent = taskName.readOnly ? "Edit" : "Save";

    if (taskName.readOnly) {
      task.task = taskName.value;
      saveTasksToStorage();
    }
  });

  return editBtn;
};

// Build UI
const buildPage = (tasksArr) => {
  listContainer.replaceChildren();

  tasksArr.forEach((task) => {
    const taskContainer = document.createElement("div");

    if (task.completed) {
      taskContainer.classList.add("completed");
    }

    const taskName = document.createElement("input");
    taskName.classList.add("task-name");
    taskName.readOnly = true;
    taskName.value = task.task;

    const completeInput = completeTaskInput(task);
    const deleteBtn = deleteTaskButton(task);
    const editBtn = editTaskButton(task, taskName);

    taskContainer.append(completeInput, taskName, editBtn, deleteBtn);
    listContainer.append(taskContainer);
  });
};

// Filter tasks
const filterArr = (tasksArr) => {
  return tasksArr.filter((task) => filters.showCompleted || !task.completed);
};

// Render page
const renderPage = () => {
  const storedTasks = localStorage.getItem("tasks");
  if (storedTasks) {
    tasks = JSON.parse(storedTasks);
  }
  buildPage(filterArr(tasks));
};

renderPage();
