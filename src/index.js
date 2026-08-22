import { getTasks, saveTasks } from "./storageManager.js";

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

const taskModal = () => {
  const dialog = document.createElement("dialog");
  const closeBtn = document.createElement("button");
  const submitBtn = document.createElement("button");

  const formContainer = document.createElement("div");

  const form = document.createElement("form");

  const title = document.createElement("input");
  const titleLabel = document.createElement("label");

  const description = document.createElement("textarea");
  const descriptionLabel = document.createElement("label");

  const dueDate = document.createElement("input");
  const dueDateLabel = document.createElement("label");

  const prioritySelection = document.createElement("select");
  const prioritySelectLabel = document.createElement("label");

  const priorities = ["low", "medium", "high"];
  for (let priority of priorities) {
    const option = document.createElement("option");
    option.value = priority;
    option.textContent = priority;
    prioritySelection.append(option);
  }
  formContainer.classList.add("form-container");

  titleLabel.textContent = "Title *";
  descriptionLabel.textContent = "Description";
  dueDateLabel.textContent = "Due Date";
  dueDate.type = "date";
  prioritySelectLabel.textContent = "Priority";
  submitBtn.textContent = "Save Task";

  titleLabel.htmlFor = "titlle";
  descriptionLabel.htmlFor = "desc";
  prioritySelectLabel.htmlFor = "priority";
  dueDateLabel.htmlFor = "dueDate";

  title.name = "title";
  description.name = "description";
  dueDate.name = "dueDate";
  prioritySelection.name = "priority";

  title.id = "title";
  description.id = "desc";
  dueDate.id = "dueDate";
  prioritySelection.id = "priority";

  dialog.id = "task-dialog";
  closeBtn.textContent = "Cancel";
  closeBtn.commandForElement = dialog;
  closeBtn.command = "close";
  closeBtn.type = "button";

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    let task = {}
    for (const [name, value] of data) {
      console.log(name, ":", value);
      
  Object.assign(task, {[name]: value})
    }
saveTasks(task)
    dialog.close()
  });

  form.method = "dialog";

  form.append(
    titleLabel,
    title,
    descriptionLabel,
    description,
    dueDateLabel,
    dueDate,
    prioritySelectLabel,
    prioritySelection,
    submitBtn,
    closeBtn,
  );
  formContainer.append(form);
  dialog.append(formContainer);
  container.append(dialog);
};
taskModal();
