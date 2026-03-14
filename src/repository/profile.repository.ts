import { Profile, type IProfile, type ProfileDocument } from "../models/ProfileModel.js";

export const findAllProfiles = async () => {
  const profiles = await Profile.find();
  return profiles as ProfileDocument[];
};

export const findProfileById = async (id: string) => {
  const profile = await Profile.findById(id);
  return profile as ProfileDocument | null;
};

export const createProfile = async (data: IProfile) => {
  const profile = await Profile.create(data);
  return profile as ProfileDocument;
};

export const updateProfile = async (id: string, data: Partial<IProfile>) => {
    const profile = await Profile.findByIdAndUpdate(id, data, { new: true });
    return profile as ProfileDocument | null;
}

export const softDeleteProfile = async (id: string) => {
    const profile = await Profile.findByIdAndUpdate(id, { isDeleted: true, deletedAt: new Date() }, { new: true });
    return profile as ProfileDocument | null;
}

export const hardDeleteProfile = async (id: string) => {
    await Profile.findByIdAndDelete(id);
}