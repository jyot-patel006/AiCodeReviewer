import express from "express";
import { getReview } from "../controllers/ai.controller.js";

const router = express.Router();

// note the leading slash
router.post("/get-review", getReview);

export default router;
