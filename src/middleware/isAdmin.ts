import { Request, Response, NextFunction } from "express";

export default function isAdmin(req: Request, res: Response, next: NextFunction) {
  if (!req.user) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  // if (req.user.role !== "admin") {
  //   return res.status(403).json({ message: "Access denied. Admins only." });
  // }

  next();
}
