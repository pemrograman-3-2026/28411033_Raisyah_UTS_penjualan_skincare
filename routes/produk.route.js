import { Router } from "express";
import { create, getAll, getById, update, remove } from "../controllers/produk.controller.js";

const router = Router();

// CREATE
router.post("/", create);

// READ ALL
router.get("/", getAll);

// READ BY ID
router.get("/:id", getById);

// UPDATE
router.put("/:id", update);

// DELETE
router.delete("/:id", remove);

export default router;
