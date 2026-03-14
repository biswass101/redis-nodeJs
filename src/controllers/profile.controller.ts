import { type Request, type Response } from "express";
import type { IProfile } from "../models/ProfileModel.js";
import {
    createProfile as createProfileService,
    getProfileById as getProfileByIdService,
    getProfiles as getProfilesService,
    updateProfile as updateProfileService,
    softDeleteProfile as softDeleteProfileService,
    hardDeleteProfile as hardDeleteProfileService
} from "../service/profile.service.js";

const handleError = (res: Response, message: string, status = 500) => {
    return (error: unknown) => {
        console.error(message, error);
        res.status(status).json({ message });
    };
};

export const listProfilesController = async (_req: Request, res: Response) => {
    try {
        const profiles = await getProfilesService();
        res.json(profiles);
    } catch (error) {
        handleError(res, "Failed to list profiles")(error);
    }
};

export const getProfileController = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({ message: "Profile id is required" });
        }

        const profile = await getProfileByIdService(id as string);

        if (!profile) {
            return res.status(404).json({ message: "Profile not found" });
        }

        res.json(profile);
    } catch (error) {
        handleError(res, "Failed to get profile")(error);
    }
};

export const createProfileController = async (req: Request, res: Response) => {
    try {
        const payload = req.body as IProfile;

        console.log("Received payload:", payload);

        if (!payload?.name || !payload?.email || typeof payload.age !== "number") {
            return res.status(400).json({ message: "name, email, and age are required" });
        }

        const profile = await createProfileService(payload);
        res.status(201).json(profile);
    } catch (error) {
        handleError(res, "Failed to create profile")(error);
    }
};

export const updateProfileController = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const payload = req.body as Partial<IProfile>;

        if (!id) {
            return res.status(400).json({ message: "Profile id is required" });
        }

        const profile = await updateProfileService(id as string, payload);

        if (!profile) {
            return res.status(404).json({ message: "Profile not found" });
        }

        res.json(profile);
    } catch (error) {
        handleError(res, "Failed to update profile")(error);
    }
}


export const softDeleteProfileController = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({ message: "Profile id is required" });
        }

        const profile = await softDeleteProfileService(id as string);

        if (!profile) {
            return res.status(404).json({ message: "Profile not found" });
        }

        res.json(profile);
    } catch (error) {
        handleError(res, "Failed to soft delete profile")(error);
    }
}

export const hardDeleteProfileController = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({ message: "Profile id is required" });
        }

        await hardDeleteProfileService(id as string);

        res.json({ message: "Profile deleted successfully" });
    } catch (error) {
        handleError(res, "Failed to hard delete profile")(error);
    }
}
