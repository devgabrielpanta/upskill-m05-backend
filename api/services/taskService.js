const taskList = [];

export const getTasks = () => {
  return taskList;
};

export const createTask = (title) => {
  const newTask = { id: taskList.length + 1, title };
  taskList.push(newTask);
  return newTask;
};

export const updateTask = (id, title) => {
  const taskIndex = taskList.findIndex((task) => task.id === parseInt(id));

  if (taskIndex === -1) {
    return null;
  }

  taskList[taskIndex].title = title;
  return taskList[taskIndex];
};

export const deleteTask = (id) => {
  const taskIndex = taskList.findIndex((task) => task.id === parseInt(id));

  if (taskIndex === -1) {
    return false;
  }

  taskList.splice(taskIndex, 1);
  return true;
};
