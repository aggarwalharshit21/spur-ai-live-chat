import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import chatRoutes from "./routes/chat";
import "./db/database";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// 👇 ADD THIS HEALTH CHECK ROUTE
app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.use("/chat", chatRoutes);

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
