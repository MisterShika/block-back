// src/app.ts
import cors from "cors";
import express, { Express } from "express";
import userRoutes from "./routes/userRoutes";


const app: Express = express();

app.use(
  cors({
    origin: "http://localhost:3001",
  })
);

app.use(express.json());

app.get("/", (_req, res) => {
  res.send("Hello from Express + TypeScript");
});

app.use("/users", userRoutes);

export default app;