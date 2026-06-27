import { NextResponse } from "next/server";
import {getServerSession } from "next-auth";
import crypto from "crypto"
import { authOptions } from "./auth";

export async function requireUser() {
    const session = await getSession();
    if (!session || !session.user)
        return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 } ), session: null };
    return { error: null, session };
}

export async function requireAdmin() {
    const { error, session } = await requireUser();
    if (error || session?.user?.role !== "admin")
        return { error: NextResponse.json({ error: "Forbidden" }, { status: 403 } ), session: null };
    return { error: null, session };
}

/////////////////////////////////////////////////////////

export function generateToken():string{
    return crypto.randomBytes(32).toString("hex")
}

export async function getSession(){
    return getServerSession(authOptions)
}