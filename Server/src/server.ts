import express from "express";
import dotenv from "dotenv"
dotenv.config();
import notificationRoutes from "./routes/notification.routes"


const app = express();
app.use(express.json());
app.use(notificationRoutes);

app.listen(process.env.port||3000,()=>{
    console.log(`Server is running on port ${process.env.port||3000}`);
})