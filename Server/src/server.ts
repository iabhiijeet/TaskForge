import "dotenv/config";
import express from "express";
import notificationRoutes from "./routes/notification.routes.js";

const app = express();
app.use(express.json());
app.use(notificationRoutes);

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
