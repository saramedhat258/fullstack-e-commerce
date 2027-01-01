import { IAddress } from "@/app/types/types";
import { ConnectDB } from "@/lib/db";
import User from "@/models/User";
import mongoose from "mongoose";

export class UserServiceError extends Error {
    status: number;

    constructor(message: string, status = 400) {
        super(message);
        this.name = "UserServiceError";
        this.status = status;
    }
}

export async function getAllUsers() {
    await ConnectDB();
    return User.find({}).sort({ createdAt: -1 }).lean();
}

export async function getUserById(userId: string) {
    await ConnectDB();
    if (!mongoose.Types.ObjectId.isValid(userId)) return null;
    return User.findById(userId).lean();
}

export async function updateUserById(userId: string, updates: Record<string, unknown>) {
    await ConnectDB();
    if (!mongoose.Types.ObjectId.isValid(userId)) return null;
    return User.findByIdAndUpdate(userId, { $set: updates }, {
        new: true,
        runValidators: true,
    });
}

export async function saveRecentUserAddress(
    userId: string,
    address: IAddress,
    session?: mongoose.ClientSession
) {
    await ConnectDB();
    if (!mongoose.Types.ObjectId.isValid(userId)) {
        throw new UserServiceError("Invalid user ID", 400);
    }

    const query = User.findById(userId);
    if (session) query.session(session);
    const user = await query;
    if (!user) throw new UserServiceError("User not found", 404);

    const sameAddress = (saved: IAddress) =>
        saved.country === address.country &&
        saved.phone === address.phone &&
        saved.city === address.city &&
        saved.street === address.street &&
        (saved.building ?? "") === (address.building ?? "") &&
        (saved.postalCode ?? "") === (address.postalCode ?? "");

    const existingIndex = user.addresses.findIndex((saved: IAddress) => sameAddress(saved));
    if (existingIndex >= 0) {
        const [existingAddress] = user.addresses.splice(existingIndex, 1);
        user.addresses.unshift(existingAddress);
    } else {
        user.addresses.unshift(address);
    }
    user.addresses = user.addresses.slice(0, 3) as typeof user.addresses;

    await user.save(session ? { session } : undefined);
    return user;
}
