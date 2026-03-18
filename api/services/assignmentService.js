let assignmentList = [
  { id: 1, taskId: 1, userId: 1 },
  { id: 2, taskId: 2, userId: 2 },
];

export const getAllAssignments = () => {
  return assignmentList;
};

export const getAssignmentsByUserId = (userId) => {
  let assignments = [];
  assignmentList.forEach((assignment) => {
    if (assignment.userId === userId) {
      assignments.push(assignment);
    }
  });
  return assignments;
};

export const getAssignmentsByTaskId = (taskId) => {
  return assignmentList.filter(
    (assignment) => assignment.taskId === parseInt(taskId),
  );
};

export const createAssignment = (taskId, userId) => {
  const existsingAssignment = assignmentList.find(
    (assignment) =>
      assignment.taskId === parseInt(taskId) && assignment.userId === userId,
  );
  if (existsingAssignment) return null; // Avoid redundancy

  const newAssignment = {
    id: assignmentList.length + 1,
    taskId: parseInt(taskId),
    userId: parseInt(userId),
  };
  assignmentList.push(newAssignment);
  return newAssignment;
};

export const deleteAssignment = (id) => {
  const index = assignmentList.findIndex(
    (assignment) => assignment.id === parseInt(id),
  );
  if (index === -1) {
    return false;
  }
  assignmentList.splice(index, 1);
  return true;
};

export const removeUserFromTask = (taskId, userId) => {
  const index = assignmentList.findIndex(
    (assignment) =>
      assignment.taskId === parseInt(taskId) && assignment.userId === userId,
  );
  if (index === -1) {
    return false;
  }
  assignmentList.splice(index, 1);
  return true;
};

export const deleteAssignmentsByTaskId = (taskId) => {
  assignmentList = assignmentList.filter(
    (assignment) => assignment.taskId !== parseInt(taskId),
  );
};

export const deleteAssignmentsByUserId = (userId) => {
  assignmentList = assignmentList.filter(
    (assignment) => assignment.userId !== parseInt(userId),
  );
};
