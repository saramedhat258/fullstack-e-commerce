
import { ConnectDB } from "@/lib/db";
import { requireAdmin } from "@/lib/utils";
import Product from "@/models/Product";
import Category from "@/models/Category";

type RouteParams = {
    params: Promise<{ id: string }>
}

export async function GET(req: Request, { params }: RouteParams) {
    const { id } = await params;
    await ConnectDB()
    const product = await Product.findById(id).populate("category")
    return Response.json(product)
}

//require admin
export async function PATCH(req: Request, { params }: RouteParams) {
    const { error} = await requireAdmin();
    if (error) return error;

    const { id } = await params;
    const body = req.json()
    await ConnectDB()
    const updatedProduct = await Product.findByIdAndUpdate(id, body, { new: true })
    return Response.json(updatedProduct)
}
export async function DELETE(req: Request, { params }: RouteParams) {
    const {error} = await requireAdmin();
    if (error) return error;

    const { id } = await params;
    await ConnectDB()
    await Product.findByIdAndDelete(id)
    return Response.json({ success: true })
}