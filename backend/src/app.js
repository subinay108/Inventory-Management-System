import express from "express";
import cors from "cors";
import morgan from "morgan";

import productRoutes from './routes/productRoutes.js';
// import orderRoutes from "./routes/orderRoutes.js";
// import supplierRoutes from "./routes/supplierRoutes.js";
// import inventoryRoutes from "./routes/inventoryRoutes.js";
import authRoutes from './routes/authRoutes.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/products", productRoutes);
// app.use("/api/orders", orderRoutes);
// app.use("/api/suppliers", supplierRoutes);
// app.use("/api/inventory", inventoryRoutes);

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Inventory Management API Running");
});

export default app;
