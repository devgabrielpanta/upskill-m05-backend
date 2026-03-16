import { getUserById } from "../services/userService.js";

export const checkUserExists = (req, res, next) => {
  const userId = req.params.id;

  const user = getUserById(userId);

  if (!user) return res.status(404).json({ error: "User not found" });

  req.user = user;

  next();
};
