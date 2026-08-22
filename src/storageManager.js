const tasks = [
  {
    title: "abc",
    description: "apec",
    dueDate: "11/2/22",
    priority: "low",
    completed: false,
  },
  {
    title: "abc101",
    description: "apec101",
    dueDate: "11/2/11",
    priority: "medium",
    completed: true,
  },
  {
    title: "abc102",
    description: "apec102",
    dueDate: "11/2/33",
    priority: "high",
    completed: false,
  },
];

const getTasks = () => {
  return JSON.parse(localStorage.getItem("tasks"));
};
const saveTasks = (task) => {
  let taskList = JSON.parse(localStorage.getItem("tasks")) || [];
  taskList.push(task);
  localStorage.setItem("tasks", JSON.stringify(taskList));
};

const getProject = () => {
  return JSON.parse(localStorage.getItem("projects"));
};
const saveProject = (project) => {
  let projectList = JSON.parse(localStorage.getItem("projects")) || [];
  projectList.push(project);
  localStorage.setItem("projects", JSON.stringify(projectList));
};

export { getTasks, saveTasks, getProject, saveProject };

