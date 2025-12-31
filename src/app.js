import express from "express";
import userRouter from "./routes/user.routes.js";
import classRouter from "./routes/class.routes.js";
import { errorMiddleware } from "./middlewares/errorHandler.middleware.js";
const app = express();
app.use(express.json({ limit: "16kb" }));
app.use("/api/v1/auth", userRouter);
app.use("/api/v1/class", classRouter);

app.use(errorMiddleware);
export { app };
