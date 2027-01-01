import { requireUser } from "@/lib/utils";
import { adminUpdateUserSchema, updateProfileSchema } from "@/lib/validations/userData";
import mongoose from "mongoose";
import { getUserById, saveRecentUserAddress, updateUserById, UserServiceError } from "@/services/user.service";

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
        const user = await getUserById(id);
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

        if (!isAdmin && "newAddress" in schemaResult.data && schemaResult.data.newAddress) {
            const { newAddress, addresses, ...rest } = schemaResult.data;
            if (addresses) {
                return Response.json(
                    { error: "Provide either addresses or newAddress, not both" },
                    { status: 400 }
                );
            }

            await saveRecentUserAddress(id, newAddress);
            const updatedUser = Object.keys(rest).length > 0
                ? await updateUserById(id, rest)
                : await getUserById(id);

            return Response.json({ data: updatedUser }, { status: 200 });
        }

        const updatedUser = await updateUserById(id, schemaResult.data);

        if (!updatedUser) {
            return Response.json({ error: "user not found" }, { status: 404 });
        }

        return Response.json({ data: updatedUser }, { status: 200 });
    } catch (e) {
        console.log(`PATCH /api/users/[id] error:`, e);
        if (e instanceof UserServiceError) {
            return Response.json({ error: e.message }, { status: e.status });
        }
        return Response.json({ error: "failed to update user" }, { status: 500 });
    }
}
