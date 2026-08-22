import { getTasks } from "./storageManager.js";
import "./style.css";
const container = document.querySelector(".container");
const task = document.querySelector(".taskElement");
const list = document.createElement("ul");
const tasks = getTasks();

const displayTask = (task) => {
  const listContent = document.createElement("li");
  const checkbox = document.createElement("input");
  const taskTitle = document.createElement("h2");
  const description = document.createElement("p");
  const prioritySelect = document.createElement("select");
  const priorityOptions = document.createElement("option");
  const notes = document.createElement("p");
  const dueDate = document.createElement("p");

  const editButton = document.createElement("button");
  const deleteButton = document.createElement("button");

  taskTitle.value = task.title;
  description.value = task.description;
  notes.textContent = task.notes || "sfdianzosdhogfusbhnofo";
  dueDate.value = task.dueDate;

  priorityOptions.textContent = task.priority;
  prioritySelect.append(priorityOptions);

  checkbox.type = "checkbox";
  if (task.completed) {
    checkbox.checked = true;
  }

  listContent.classList.add("taskElement");

  editButton.textContent = "Edit";
  editButton.id = "edit";

  editButton.addEventListener("click", (e) => {
    prioritySelect.contenteditable = "plaintext-only";
    dueDate.disabled = false;
    notes.disabled = false;
    description.disabled = false;
    checkbox.disabled = false;
    taskTitle.disabled = false;
  });

  deleteButton.textContent = "Delete";
  deleteButton.id = "delete";
  prioritySelect.disabled = true;
  dueDate.disabled = true;
  notes.disabled = true;
  description.disabled = true;

  taskTitle.disabled = true;
  checkbox.disabled = true;

  listContent.append(
    checkbox,
    taskTitle,
    description,
    prioritySelect,
    notes,
    dueDate,
    editButton,
    deleteButton,
  );

  list.appendChild(listContent);
};

for (let task of tasks) {
  displayTask(task);
}
// container.append(list);

