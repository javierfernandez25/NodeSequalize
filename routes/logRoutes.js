// routes/logRoutes.js
import express from "express";
import logController from "../controllers/logController.js";

const router = express.Router();

// CRUD Endpoints
router.get("/", logController.findAll);
router.get("/:id", logController.findById);
router.post("/", logController.create);
router.put("/:id", logController.update);
router.delete("/:id", logController.delete);

export default router;
