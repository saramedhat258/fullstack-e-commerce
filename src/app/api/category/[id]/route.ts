/* eslint-disable @typescript-eslint/no-explicit-any */
import { ConnectDB } from "@/lib/db";
import { requireAdmin } from "@/lib/utils";
import Category from "@/models/Category";
import { deleteCategory, getCategory, updateCategory } from "@/services/category.service";

export async function GET(_: Request, { params }: any) {
    const { id } = await params;

    try {
        const category = await getCategory(id)
        return Response.json(category)
    } catch (error) {
        console.log("/GET api/category/id error:", error)
        return Response.json({ error: "can’t get category" }, { status: 500 })
    }

}

export async function PUT(req: Request, { params }: any) {
    const { error } = await requireAdmin();
    if (error) return error;

    const body = await req.json()
    const { id } = await params;
    try {
        const category = await updateCategory(body, id)
        return Response.json(category)
    } catch (error) {
        console.log("/PUT api/category/id error:", error)
        return Response.json({ error: "can’t edit category" }, { status: 500 })
    }

}

export async function DELETE(_: Request, { params }: any) {
    const { error } = await requireAdmin();
    if (error) return error;
    const { id } = await params;
    try {
        await deleteCategory(id)
        return Response.json({ success: true })
    } catch (error) {
        console.log("/DELETE api/category/id error:", error)
        return Response.json({ error: "can’t delete category" }, { status: 500 })
    }

}
