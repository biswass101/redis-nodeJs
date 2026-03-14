import { redis } from "../config/redis.config.js";
import type { IProfile, ProfileDocument } from "../models/ProfileModel.js";
import {
  findAllProfiles as repositoryFindAll,
  findProfileById as repositoryFindById,
  createProfile as repositoryCreate,
  updateProfile as repositoryUpdate,
    softDeleteProfile as repositorySoftDelete,
    hardDeleteProfile as repositoryHardDelete,
} from "../repository/profile.repository.js";

const cacheKey = (id: string) => `profile:${id}`;
const CACHE_TTL_SECONDS = 60 * 60; // 1 hour


export const invalidateProfileCache = async (id: string) => {
  await redis.del(cacheKey(id));
};

export const getProfiles = async (): Promise<ProfileDocument[]> => {
  return repositoryFindAll();
};

export const getProfileById = async (id: string): Promise<ProfileDocument | null> => {
  const key = cacheKey(id);
  const cached = await redis.get(key);

  if (cached) {
    console.log(`Cache hit for profile ${id}`);
    return JSON.parse(cached) as ProfileDocument;
  }


  console.log(`Cache miss for profile ${id}`);
  const profile = await repositoryFindById(id);

  if (profile) {
    await redis.set(key, JSON.stringify(profile), "EX", CACHE_TTL_SECONDS);
  }

  return profile;
};

export const createProfile = async (data: IProfile) => {
  const profile = await repositoryCreate(data);
  await redis.set(
    cacheKey(profile._id.toString()),
    JSON.stringify(profile),
    "EX",
    CACHE_TTL_SECONDS,
  );
  return profile;
};


export const updateProfile = async (id: string, data: Partial<IProfile>) => {
    const profile = await repositoryUpdate(id, data);

    if (profile) {
        await redis.set(
            cacheKey(profile._id.toString()),
            JSON.stringify(profile),
            "EX",
            CACHE_TTL_SECONDS,
        )
    }
    return profile;
}

export const softDeleteProfile = async (id: string) => {
    const profile = await repositorySoftDelete(id);

    if (profile) {
        await redis.del(cacheKey(id));
    }
    return profile;
}

export const hardDeleteProfile = async (id: string) => {
    const profile = await repositoryHardDelete(id);
    await redis.del(cacheKey(id));
    return profile;
}
