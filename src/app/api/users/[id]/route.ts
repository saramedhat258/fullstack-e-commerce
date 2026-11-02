import { ConnectDB } from "@/lib/db"
import { requireUser } from "@/lib/utils";
import { adminUpdateUserSchema, updateProfileSchema } from "@/lib/validations/userData";
import User from "@/models/User";
import { NextResponse } from "next/server";

type RouteParams = {
    params: Promise<{ id: string }>
}

export async function GET(req: Request, { params }:RouteParams ) {
    const { session, error } = await requireUser()
    const { id } = await params

    if (error) return error
    const isOwnProfile = session?.user.id === id;
    const isAdmin = session?.user.role === "admin";
    if (!isOwnProfile && !isAdmin) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    try {
        await ConnectDB();
        const user = await User.findById(id).lean()
        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }
        return NextResponse.json({ data: user }, { status: 200 })
    } catch (e) {
        console.error(`GET /api/user/[id] error:`, e);
        return NextResponse.json({ err: "Failed to load user" }, { status: 500 })
    }
}

export async function PATCH(req: Request, { params }: RouteParams) {
    const { id } = await params
    const { session } = await requireUser()
    const isAdmin = session?.user.role === "admin"
    const yourProfile = session?.user.id === id
    if (!isAdmin && !yourProfile) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    try {
        //validate body
        const body = await req.json()
        const schema = isAdmin ? adminUpdateUserSchema : updateProfileSchema
        const schemaResult = schema.safeParse(body)

        if (!schemaResult.success) {
            const { fieldErrors } = schemaResult.error.flatten()
            return NextResponse.json({ error: "Validation Failed", fieldErrors }, { status: 422 })
        }

        await ConnectDB();
        const updatedUser = User.findByIdAndUpdate(
            id,
            { $set: schemaResult.data },
            { new: true, runValidators: true }
        )

        if (!updatedUser)
            return NextResponse.json({ error: "user not found" }, { status: 404 })

        return NextResponse.json({ data: updatedUser }, { status: 200 })

    } catch (e) {
        console.log(`PATCH /api/users/[id] error:`, e);

        return NextResponse.json({ error: "failed to update user" }, { status: 500 })
    }
}