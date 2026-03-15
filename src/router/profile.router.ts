import express from "express";
import {
  createProfileController,
  getProfileController,
  hardDeleteProfileController,
  listProfilesController,
  softDeleteProfileController,
  updateProfileController,
} from "../controllers/profile.controller.js";
import { profileRateLimitingMiddleware } from "../middlewares/rate-limiting.middleware.js";
const router = express.Router();

router.get("/", listProfilesController);
router.get("/:id", profileRateLimitingMiddleware, getProfileController);
router.post("/", createProfileController);
router.patch("/:id", updateProfileController);
router.delete("/:id", softDeleteProfileController);
router.delete("/:id/hard", hardDeleteProfileController);

export { router as profileRouter };
