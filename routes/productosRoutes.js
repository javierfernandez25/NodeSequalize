// routes/productosRoutes.js
import express from "express";
import productosController from "../controllers/productosController.js";

const router = express.Router();

// CRUD Endpoints
router.get("/", productosController.findAll);
router.get("/:id", productosController.findById);
router.post("/", productosController.create);
router.put("/:id", productosController.update);
router.delete("/:id", productosController.delete);

export default router;
