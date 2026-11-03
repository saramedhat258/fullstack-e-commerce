/* eslint-disable @typescript-eslint/no-explicit-any */

import { requireAdmin } from "@/lib/utils";
import mongoose from "mongoose";
import { deleteProduct, getProductByID, updateProduct } from "@/services/product.service";
import { NextRequest } from "next/server";

type RouteParams = {
    params: Promise<{ id: string }>
}

export async function GET(req: Request, { params }: RouteParams) {
    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return Response.json(null, { status: 404 });
    }
    //db connection and logic
    try {
        const product=await getProductByID(id)
        return Response.json(product)
    } catch (error) {
        console.log("/GET api/products/id error:", error)
        return Response.json({ error:"can’t get product" }, { status: 500 })
    }

}

//require admin
export async function PATCH(req: NextRequest, { params }: RouteParams) {
    const { error } = await requireAdmin();
    if (error) return error;

    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return Response.json({ error: "Invalid product ID" }, { status: 400 });
    }
    const body = await req.json()
    //db connection and logic
    try {
        const updatedProduct= await updateProduct(body,id)
        return Response.json(updatedProduct)
    } catch (error) {
        console.log("/Patch api/products/id error:", error)
        return Response.json({ error:"can’t edit product" }, { status: 500 })
    }

}

/*handle the case if product deleted and it is in users cart (delete it or make it not-found) */
export async function DELETE(req: Request, { params }: RouteParams) {
    const { error } = await requireAdmin();
    if (error) return error;
    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return Response.json({ error: "Invalid product ID" }, { status: 400 });
    }

    //db connection and logic
    try {
        await deleteProduct(id)
        return Response.json({ success: true })
    } catch (error) {
        console.log("/DELETE api/products/id error:", error)
        return Response.json({ error:"can’t delete product" }, { status: 500 })
    }

}