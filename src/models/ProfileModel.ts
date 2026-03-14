import mongoose, { type Document } from "mongoose";

export interface IProfile {
  name: string;
  email: string;
  age: number;
  isDeleted?: boolean;
  deletedAt?: Date;
}

export type ProfileDocument = IProfile & Document;

const profileSchema = new mongoose.Schema<IProfile>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  age: { type: Number, required: true },
  isDeleted: { type: Boolean, default: false },
  deletedAt: { type: Date },
}, {
  timestamps: true,
});

export const Profile = mongoose.model<IProfile>("Profile", profileSchema);
