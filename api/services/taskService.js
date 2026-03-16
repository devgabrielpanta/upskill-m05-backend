// Cria um array tasks com objetos: id, title, category, completed, responsableName, completedAt.
const taskList = [
  {
    id: 1,
    title: "Sample Task",
    category: "General",
    completed: false,
    responsableName: "John Doe",
    completedAt: null,
  },
  {
    id: 2,
    title: "Another Task",
    category: "Work",
    completed: true,
    responsableName: "Jane Smith",
    completedAt: "2024-06-01T10:00:00Z",
  },
];

export const getTasks = () => {
  return taskList;
};

export const getTaskStats = () => {
  let stats = {
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
  };

  taskList.forEach((task) => {
    stats.totalTasks++;
    if (task.completed) {
      stats.completedTasks++;
    } else {
      stats.pendingTasks++;
    }
  });
  return stats;
};

export const createTask = (title, category, responsableName) => {
  const newTask = {
    id: taskList.length + 1,
    title,
    category,
    completed: false,
    responsableName,
    completedAt: null,
  };
  taskList.push(newTask);
  return newTask;
};

export const updateTask = (
  id,
  title,
  category,
  responsableName,
  completed,
  completedAt,
) => {
  const taskIndex = taskList.findIndex((task) => task.id === parseInt(id));

  if (taskIndex === -1) {
    return null;
  }

  taskList[taskIndex].title = title;
  taskList[taskIndex].category = category;
  taskList[taskIndex].responsableName = responsableName;
  taskList[taskIndex].completed = completed;
  taskList[taskIndex].completedAt = completedAt;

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
