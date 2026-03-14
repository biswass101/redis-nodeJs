import express from "express";
import { profileRouter } from "./profile.router.js";

const router = express.Router();

router.use("/profiles", profileRouter);


export default router;
