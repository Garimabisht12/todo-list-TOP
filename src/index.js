import { getTasks, saveTasks } from "./storageManager.js";

import "./style.css";
const container = document.querySelector(".container");
// const task = document.querySelector(".taskElement");
const list = document.createElement("ul");
const tasks = getTasks();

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
    let task = {};
    for (const [name, value] of data) {
      Object.assign(task, { [name]: value });
    }
    saveTasks(task);
    dialog.close();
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

const displayTask = (task) => {
  const listContent = document.createElement("li");
  const details = document.createElement("div");
  const overview = document.createElement("div");
  const checkbox = document.createElement("input");
  const taskTitle = document.createElement("h2");

  const dueDate = document.createElement("p");

  const expandButton = document.createElement("button");
  const deleteButton = document.createElement("button");
  taskTitle.textContent = task.title;
  dueDate.textContent = task.dueDate;

  checkbox.type = "checkbox";
  if (task.completed) {
    checkbox.checked = true;
  }

  listContent.classList.add("taskElement");
  overview.classList.add("overview");
  expandButton.textContent = "Expand";
  expandButton.id = "expand";

  let expanded = true;
  listContent.addEventListener("click", (e) => {
    if (e.target.id === "expand") {
      expanded = expandTask(task, expanded);
      // console.log(e.target.parentElement)
    }
    if (e.target.id === "delete") {
      console.log(task.title + "removed");
    }
  });

  deleteButton.textContent = "Delete";
  deleteButton.id = "delete";

  details.classList.add("taskDetails");
  overview.append(taskTitle, dueDate);
  details.append(overview);
  listContent.append(checkbox, details, expandButton, deleteButton);

  list.appendChild(listContent);
};

for (let task of tasks) {
  displayTask(task);
}
container.append(list);

taskModal();

const expandTask = (task, expanded) => {
  if (expanded) {
    const details = document.querySelector(".taskDetails");
    const extraDetails = document.createElement("div");
    const description = document.createElement("p");
    const priority = document.createElement("p");
    const notes = document.createElement("p");

    description.textContent = task.description;
    notes.textContent = task.notes || "sfdianzosdhogfusbhnofo";
    priority.textContent = task.priority;
    extraDetails.classList.add("extraInfo");
    extraDetails.append(description, priority, notes);
    details.append(extraDetails);
  }
else{
  const extraDetails = document.querySelector('.extraInfo')
  extraDetails.remove();
}
  return !expanded;
};
