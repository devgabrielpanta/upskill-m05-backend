import * as assignmentService from "../services/assignmentService.js";

export const getAllAssignments = async (req, res) => {
  try {
    const assignments = assignmentService.getAllAssignments();
    res.status(200).json(assignments);
  } catch (error) {
    res.status(500).json({ message: "Error fetching assignments" });
  }
};

export const deleteAssignment = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = assignmentService.deleteAssignment(id);
    if (!deleted) {
      return res.status(404).json({ message: "Assignment not found" });
    }
    res.status(200).json({ message: "Assignment deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting assignment" });
  }
};
