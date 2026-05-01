import mongoose from "mongoose";

interface IUser {
    name?: string,
    email: string,
    password?: string,
    googleId?: string,
    role: 'user' | 'admin',
}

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
        password: String,
        googleId: String,
        role: {
            type: String,
            enum:['user','admin'],
            default: 'user',
        },
    },
    { timestamps: true }
)

const User = mongoose.models.User || mongoose.model<IUser>("User", userSchema);
export default User
