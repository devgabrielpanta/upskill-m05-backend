import { getUserById } from "../services/user.service.js";

export const resolveUser = (paramName = "userId") => {
  return async (req, res, next) => {
    try {
      const userId = Number(req.params[paramName]);

      if (Number.isNaN(userId)) {
        return res.status(400).json({ error: "Invalid user id" });
      }

      const user = await getUserById(userId);

      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      req.user = { userId: user.id };

      next();
    } catch (error) {
      console.error("Error in resolveUser middleware:", error);
      if (error.message.toLowerCase() === "user not found") {
        return res.status(404).json({ error: "User not found" });
      }
      return res.status(500).json({ error: "Internal server error" });
    }
  };
};
