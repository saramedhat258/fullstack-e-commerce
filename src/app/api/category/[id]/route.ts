/* eslint-disable @typescript-eslint/no-explicit-any */
import { ConnectDB } from "@/lib/db";
import { requireAdmin } from "@/lib/utils";
import Category from "@/models/Category";

export async function GET(_: Request, { params }: any) {
    const { id } = await params;
    await ConnectDB()
    const category = await Category.findById(id)
    return Response.json(category)
}

export async function PUT(req: Request, { params }: any) {
    const { error } = await requireAdmin();
    if (error) return error;

    await ConnectDB()
    const body = await req.json()
    const { id } = await params;
    const category = await Category.findByIdAndUpdate(id, body, { new: true })
    return Response.json(category)
}

export async function DELETE(_: Request, { params }: any) {
    const { error } = await requireAdmin();
    if (error) return error;

    await ConnectDB()
    const { id } = await params;
    await Category.findByIdAndDelete(id)
    return Response.json({ success: true })
}
