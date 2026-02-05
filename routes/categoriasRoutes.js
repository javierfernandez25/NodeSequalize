// routes/categoriasRoutes.js
import express from "express";
import categoriasController from "../controllers/categoriasController.js";

const router = express.Router();

// CRUD Endpoints
router.get("/", categoriasController.findAll);
router.get("/:id", categoriasController.findById);
router.post("/", categoriasController.create);
router.put("/:id", categoriasController.update);
router.delete("/:id", categoriasController.delete);

export default router;
