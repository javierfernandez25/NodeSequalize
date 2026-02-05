// routes/log2Routes.js
import express from "express";
import log2Controller from "../controllers/log2Controller.js";

const router = express.Router();

// CRUD Endpoints
router.get("/", log2Controller.findAll);
router.get("/:id", log2Controller.findById);
router.post("/", log2Controller.create);
router.put("/:id", log2Controller.update);
router.delete("/:id", log2Controller.delete);

export default router;
