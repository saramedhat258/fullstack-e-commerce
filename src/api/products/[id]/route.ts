/* eslint-disable @typescript-eslint/no-explicit-any */

import { ConnectDB } from "@/lib/db";
import Product from "@/models/Product";

export async function GET(req: Request, { params }: any) {
    await ConnectDB()
    const product = await Product.findById(params.id)
    return Response.json(product)
}

//require admin
export async function PATCH(req: Request, { params }: any) {
    //await requireAdmin(req)
    const body = req.json()
    await ConnectDB()
    const updatedProduct = await Product.findByIdAndUpdate(params.id, body, { new: true })
    return Response.json(updatedProduct)
}
export async function DELETE(req: Request, { params }: any) {
    //await requireAdmin(req)
    await ConnectDB()
    await Product.findByIdAndDelete(params.id)
    return Response.json({success:true})
}