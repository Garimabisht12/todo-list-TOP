import { todoListManager } from "./tasksManager.js";
import { createTodo } from "./todo.js";

const createProject = ({ name, tasks = [] }) => {
  const projectName = name;
  const taskList = tasks.map((task) => createTodo(task));

  const setName = (newName) => {
    projectName = newName;
  };
  const getName = () => projectName;

  return { name: projectName, tasks: taskList };
};

export { createProject };


