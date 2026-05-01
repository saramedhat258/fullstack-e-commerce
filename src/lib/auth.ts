/* eslint-disable @typescript-eslint/no-explicit-any */
import jwt from 'jsonwebtoken';
import User from "@/models/User";
import { ConnectDB } from "./db";

const secret = process.env.JWT_SECRET_KEY!

export function signToken(payload: any) {
    return jwt.sign(payload, secret, { expiresIn: '7d' })
}
export function verifyToken(token: string) {
    return jwt.verify(token,secret) as any
}

export async function requireUser(req: Request) {
    const auth = req.headers.get("authorization")
    if (!auth) throw new Error("Unauthorized")

    const token = auth.split(" ")[1]
    const decoded = verifyToken(token)

    await ConnectDB()
    const user = await User.findById(decoded.id)
    if (!user) throw new Error("Unauthorized")
    return user

}

export async function requireAdmin(req: Request) {
    const user = await requireUser(req)
    if (user.role !== "admin") throw new Error("Forbidden")
    return user

} 