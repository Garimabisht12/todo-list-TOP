export const createTodo = ({
  title,
  description,
  dueDate,
  priority = "low",
  completed = false,
  notes = "",
}) => {
  const details = {
    title,
    description,
    priority,
    notes,
    dueDate,
  };

  const isCompleted = completed;

  const toggleCompleted = () => {
    isCompleted = !isCompleted;
  };
  const updateDetails = (newDetail) => {
    Object.assign(details, newDetail);
  };

  const getTask = () => {
    return { ...details, completed: isCompleted };
  };

  return { getTask, updateDetails, toggleCompleted };
};
