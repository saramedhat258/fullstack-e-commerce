import { ConnectDB } from "@/lib/db";
import { requireAdmin } from "@/lib/utils";
import User from "@/models/User";
import { NextResponse } from "next/server";

//get all useres only admin allowed

export async function GET() {
    const { error } = await requireAdmin()
    if (error) return error

    try {
        await ConnectDB();
        const useres = await User.find({}).sort({ createdAt: -1 }).lean();
        
        return NextResponse.json({ data: useres }, { status: 200 })
    } catch (e) {
        console.error(`GET /api/users error:`, e);
        return NextResponse.json({ err: "Failed to load users"}, { status: 500 })
    }

}