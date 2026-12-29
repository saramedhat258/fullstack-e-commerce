import { ConnectDB } from "@/lib/db";
import { requireUser } from "@/lib/utils";
import { adminUpdateUserSchema, updateProfileSchema } from "@/lib/validations/userData";
import User from "@/models/User";
import mongoose from "mongoose";

type RouteParams = {
    params: Promise<{ id: string }>;
};

export async function GET(req: Request, { params }: RouteParams) {
    const { session, error } = await requireUser();
    if (error) return error;

    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return Response.json({ error: "Invalid user ID" }, { status: 400 });
    }

    const isOwnProfile = session?.user.id === id;
    const isAdmin = session?.user.role === "admin";
    if (!isOwnProfile && !isAdmin) {
        return Response.json({ error: "Forbidden" }, { status: 403 });
    }
    try {
        await ConnectDB();
        const user = await User.findById(id).lean();
        if (!user) {
            return Response.json({ error: "User not found" }, { status: 404 });
        }
        return Response.json({ data: user }, { status: 200 });
    } catch (e) {
        console.error(`GET /api/user/[id] error:`, e);
        return Response.json({ err: "Failed to load user" }, { status: 500 });
    }
}

export async function PATCH(req: Request, { params }: RouteParams) {
    const { session, error } = await requireUser();
    if (error) return error;

    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return Response.json({ error: "Invalid user ID" }, { status: 400 });
    }

    const isAdmin = session?.user.role === "admin";
    const yourProfile = session?.user.id === id;
    if (!isAdmin && !yourProfile) {
        return Response.json({ error: "Forbidden" }, { status: 403 });
    }

    try {
        const body = await req.json();
        const schema = isAdmin ? adminUpdateUserSchema : updateProfileSchema;
        const schemaResult = schema.safeParse(body);

        if (!schemaResult.success) {
            const { fieldErrors } = schemaResult.error.flatten();
            return Response.json({ error: "Validation Failed", fieldErrors }, { status: 422 });
        }

        await ConnectDB();

        if (!isAdmin && "newAddress" in schemaResult.data && schemaResult.data.newAddress) {
            const { newAddress, addresses, ...rest } = schemaResult.data;
            if (addresses) {
                return Response.json(
                    { error: "Provide either addresses or newAddress, not both" },
                    { status: 400 }
                );
            }

            const existingUser = await User.findById(id).select("addresses");
            if (!existingUser) {
                return Response.json({ error: "user not found" }, { status: 404 });
            }
            if ((existingUser.addresses?.length ?? 0) >= 3) {
                return Response.json(
                    { error: "You can save up to 3 addresses" },
                    { status: 422 }
                );
            }

            const updateQuery: Record<string, unknown> = {
                $push: { addresses: newAddress },
            };
            if (Object.keys(rest).length > 0) {
                updateQuery.$set = rest;
            }

            const updatedUser = await User.findByIdAndUpdate(id, updateQuery, {
                new: true,
                runValidators: true,
            });

            return Response.json({ data: updatedUser }, { status: 200 });
        }

        const updatedUser = await User.findByIdAndUpdate(
            id,
            { $set: schemaResult.data },
            { new: true, runValidators: true }
        );

        if (!updatedUser) {
            return Response.json({ error: "user not found" }, { status: 404 });
        }

        return Response.json({ data: updatedUser }, { status: 200 });
    } catch (e) {
        console.log(`PATCH /api/users/[id] error:`, e);
        return Response.json({ error: "failed to update user" }, { status: 500 });
    }
}