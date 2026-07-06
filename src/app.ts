// src/app.ts
import express, { Express } from "express";

const app: Express = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.send("Hello from Express + TypeScript");
});

export default app;