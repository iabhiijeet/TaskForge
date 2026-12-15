import { Request, Response } from "express";
import { notificationSchema } from "../validators/zod-schema.js";
import { prisma } from "../db.js";

export const postNotificationHandler = async (req: Request, res: Response) => {
    const parsed = notificationSchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.flatten() });
    }

    try {
        const notification = await prisma.notifications.create({
            data: parsed.data
        });
        return res.status(202).json({ notificationId: notification.id, status: notification.status });
    } catch {
        return res.status(500).json({ error: "Internal server error" });
    }
};

export const getNotificationById = async (req: Request, res: Response) => {
    const id = req.params.id;
    if (typeof id !== "string") {
        return res.status(400).json({ message: "Invalid notification id" });
    }

    try {
        const data = await prisma.notifications.findUnique({
            where: { id }
        });

        if (!data) {
            return res.status(404).json({ message: "Notification not found" });
        }
        return res.json(data);
    } catch {
        return res.status(500).json({ message: "Internal server error" });
    }
};
