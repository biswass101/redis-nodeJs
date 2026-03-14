import express from "express";
import {
  createProfileController,
  getProfileController,
  hardDeleteProfileController,
  listProfilesController,
  softDeleteProfileController,
  updateProfileController,
} from "../controllers/profile.controller.js";
const router = express.Router();

router.get("/", listProfilesController);
router.get("/:id", getProfileController);
router.post("/", createProfileController);
router.patch("/:id", updateProfileController);
router.delete("/:id", softDeleteProfileController);
router.delete("/:id/hard", hardDeleteProfileController);

export { router as profileRouter };
