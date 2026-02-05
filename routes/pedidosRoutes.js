// routes/pedidosRoutes.js
import express from "express";
import pedidosController from "../controllers/pedidosController.js";

const router = express.Router();

// CRUD Endpoints
router.get("/", pedidosController.findAll);
router.get("/:id", pedidosController.findById);
router.post("/", pedidosController.create);
router.put("/:id", pedidosController.update);
router.delete("/:id", pedidosController.delete);

export default router;
