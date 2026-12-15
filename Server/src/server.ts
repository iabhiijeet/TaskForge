import express from "express";
import dotenv from "dotenv"
dotenv.config();


const app = express();
app.use(express.json());

app.listen(process.env.port||3000,()=>{
    console.log(`Server is running on port ${process.env.port||3000}`);
})