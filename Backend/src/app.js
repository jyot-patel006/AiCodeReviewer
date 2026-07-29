import "dotenv/config";
import express from "express";
import aiRoutes from "./routes/ai.routes.js";
import cors from 'cors'
console.log("Gemini Key:", process.env.GOOGLE_GEMINI_API_KEY);
const app = express();
app.use(express.json())
app.get("/", (req, res) => {
  res.send("Hello Jyot");
});
app.use(cors())
app.use("/ai", aiRoutes);
export default app;
