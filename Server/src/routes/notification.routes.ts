import express from "express";
import { postNotificationHandler, getNotificationById } from "../controllers/notifications.controller.js";

const router = express.Router();

router.post("/notifications", postNotificationHandler);
router.get("/notifications/:id", getNotificationById);

export default router;
