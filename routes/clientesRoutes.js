// routes/clientesRoutes.js
import express from "express";
import clientesController from "../controllers/clientesController.js";

const router = express.Router();

// CRUD Endpoints
router.get("/", clientesController.findAll);
router.get("/:id", clientesController.findById);
router.post("/", clientesController.create);
router.put("/:id", clientesController.update);
router.delete("/:id", clientesController.delete);

export default router;
