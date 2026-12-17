import express from "express";
import dotenv from "dotenv";
import DBconnect from "./Config/db.js";
import dns from "dns";
import productRouter from "./Routers/productsRoute.js";
import customerRouter from "./Routers/customersRoute.js";
import userRouter from "./Routers/usersRoute.js";
import orderRouter from "./Routers/ordersRoute.js";
import authRouter from "./Routers/authRouter.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import cors from "cors";

dns.setServers(["8.8.8.8", "1.1.1.1"]);
dotenv.config();
DBconnect();
const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/v1/products", productRouter);
app.use("/api/v1/users", userRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/customers", customerRouter);
app.use("/api/v1/orders", orderRouter);

app.use(errorHandler);
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  res.status(statusCode).json({
    success: false,
    error: message,
    stack: err.stack,
  });
});
app.listen(process.env.PORT, () => {
  console.log(`server is running on port ${process.env.PORT}`);
});
