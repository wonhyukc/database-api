import "./config/loadEnv";
import express, { NextFunction, Request, Response } from "express";
import ordersRouter from "./routes/orders";

const app = express();

app.use(express.json());

app.use("/api", ordersRouter);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: Error, _req: Request, res: Response, next: NextFunction) => {
  console.error(err);
  if (res.headersSent) {
    next(err);
    return;
  }
  res.status(500).json({ message: "Internal server error" });
});

const port = process.env.PORT ? Number(process.env.PORT) : 3000;

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

export default app;

