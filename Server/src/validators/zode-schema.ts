import { z } from "zod";

export const notificationSchema = z.object({
    recipient: z.email(),
    message: z.string().min(1).max(500),
    status: z.enum(["queued", "processing", "sent"]).default("queued")
})