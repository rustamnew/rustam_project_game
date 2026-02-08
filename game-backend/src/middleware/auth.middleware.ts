import { NextFunction, Request, Response } from "express";
import { AuthService } from "../services/AuthService";

const authService = new AuthService(); // TODO

export const authMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    const token = authHeader.split(" ")[1];
    const userId = authService.verifyToken(token);

    if (!userId) {
        return res.status(401).json({ error: "Invalid token" });
    }

    const user = authService.getUserById(userId);
    if (!user) {
        return res
            .status(404)
            .json({ error: "User not found", test: authService.getAllUsers() });
    }

    (req as any).user = user;
    next();
};
