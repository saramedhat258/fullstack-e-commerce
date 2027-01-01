import { requireAdmin } from "@/lib/utils";
import { getAllUsers } from "@/services/user.service";

//get all useres only admin allowed

export async function GET() {
    const { error } = await requireAdmin()
    if (error) return error

    try {
        const useres = await getAllUsers();
        return Response.json({ data: useres }, { status: 200 })
    } catch (e) {
        console.error(`GET /api/users error:`, e);
        return Response.json({ err: "Failed to load users"}, { status: 500 })
    }

}
