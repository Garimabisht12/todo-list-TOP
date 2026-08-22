import { createTodo } from "./todo.js";
const todoListManager = (tasks = []) => {
  const todoList = tasks.map((task) => createTodo(task));

  const getTodoList = () => {
    return todoList.map((task) => task.getTask());
  };

  const addTask = (task) => {
    const newTask = createTodo(task);
    todoList.push(newTask);
  };

  const removeTask = (index) => {
    todoList.splice(index, 1);
  };
  const updateTask = (index, updatedValue) => {
    if (index >= 0 && index < todoList.length) {
      todoList[index].updateDetails(updatedValue);
    }
  };

  return { getTodoList, updateTask, removeTask, addTask };
};

export { todoListManager };
