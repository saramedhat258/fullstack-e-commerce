/* eslint-disable @typescript-eslint/no-explicit-any */
import { IAddress, IUser } from "@/app/types/types";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const addressSchema = new mongoose.Schema<IAddress>(
    {
        country: String,
        phone: String,
        city: String,
        street: String,
        building: String,
        postalCode: String,
    },
    { _id: true }
)

const userSchema = new mongoose.Schema<IUser>(
    {
        name: String,
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        avatar: String,
        isVerified: {
            type: Boolean,
            default: false,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        password: {
            type: String,
            select: false,
        },
        addresses: {
            type: [addressSchema],
            default: []
        },
        role: {
            type: String,
            enum: ['customer', 'admin'],
            default: 'customer',
        },
        token: {
            type: String,
            select: false,
        }
    },
    { timestamps: true }
)

userSchema.pre("save", async function (this: IUser & mongoose.Document) {
    if (!this.isModified("password") || !this.password) return;
    this.password = await bcrypt.hash(this.password, 12);
});


userSchema.methods.comparePassword = function (candidate: string): any {
    return bcrypt.compare(candidate, this.password);
};

const User = mongoose.models.User || mongoose.model<IUser>("User", userSchema);
export default User
