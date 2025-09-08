import express from "express";
import { getAllCase, createCase ,updateCase} from "../controller/caseController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, getAllCase);
router.post("/", authMiddleware, createCase);
router.patch("/:id", authMiddleware, updateCase);

export default router;