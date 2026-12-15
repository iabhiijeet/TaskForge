import express from "express"
import { postNotificationHandler, getNotificationId } from "../controllers/notifications.controller";

const app = express();

const router = express.Router();

router.post("/notifications", postNotificationHandler);
router.get("/notifications/:id", getNotificationId);

export default router;