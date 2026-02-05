// routes/detalles_pedidoRoutes.js
import express from "express";
import detalles_pedidoController from "../controllers/detalles_pedidoController.js";

const router = express.Router();

// CRUD Endpoints
router.get("/", detalles_pedidoController.findAll);
router.get("/:id", detalles_pedidoController.findById);
router.post("/", detalles_pedidoController.create);
router.put("/:id", detalles_pedidoController.update);
router.delete("/:id", detalles_pedidoController.delete);

export default router;
