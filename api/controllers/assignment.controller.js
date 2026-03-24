import * as assignmentService from "../services/assignment.service.js";

// ============================================================
//                          (C)REATE
// ============================================================
export const assignTaskToUser = async (req, res) => {
  try {
    const { taskId, userId } = req.params;

    const assignment = await assignmentService.createAssignment(taskId, userId);

    return res.status(201).json({ assignment });
  } catch (error) {
    console.log("Error assigning task to user:", error);

    return res.status(500).json({ message: "Error assigning task to user" });
  }
};

// ============================================================
//                          (R)EAD
// ============================================================
export const getAllAssignments = async (req, res) => {
  try {
    const assignments = await assignmentService.getAllAssignments();
    if (!Array.isArray(assignments) || assignments.length === 0) {
      return res.status(200).json({ assignments: [] });
    }

    return res.status(200).json(assignments);
  } catch (error) {
    console.log("Error fetching assignments:", error);
    return res.status(500).json({ message: "Error fetching assignments" });
  }
};

export const getUserAssignments = async (req, res) => {
  try {
    const { userId } = req.user;

    const assignments = await assignmentService.getAssignmentsByUserId(userId);
    if (!Array.isArray(assignments) || assignments.length === 0) {
      return res.status(200).json({ assignments: [] });
    }

    return res.status(200).json({ assignments });
  } catch (error) {
    console.log("Error fetching user assignments:", error);
    return res.status(500).json({ message: "Error fetching user assignments" });
  }
};

export const getAssignmentsByTaskId = async (req, res) => {
  try {
    const { taskId } = req.params;

    const assignments = await assignmentService.getAssignmentsByTaskId(taskId);
    if (!Array.isArray(assignments) || assignments.length === 0) {
      return res.status(200).json({ assignments: [] });
    }

    return res.status(200).json({ assignments });
  } catch (error) {
    console.log("Error fetching assignments for task:", error);
    return res.status(500).json({ message: "Error fetching assignments" });
  }
};

// ============================================================
//                          (D)ELETE
// ============================================================
export const deleteAssignment = async (req, res) => {
  try {
    const { assignmentId } = req.params;

    const deleted = await assignmentService.deleteAssignment(assignmentId);
    if (!deleted) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    return res.status(200).json({ message: "Assignment deleted successfully" });
  } catch (error) {
    console.log("Error deleting assignment:", error);
    return res.status(500).json({ message: "Error deleting assignment" });
  }
};

export const removeTaskFromUser = async (req, res) => {
  try {
    const { taskId, userId } = req.params;

    const result = await assignmentService.removeUserFromTask(taskId, userId);
    if (!result) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    return res.status(200).json({ message: "User removed from task" });
  } catch (error) {
    console.log("Error removing task from user:", error);
    return res.status(500).json({ message: "Error removing task from user" });
  }
};
