/* eslint-disable @typescript-eslint/no-explicit-any */
import { requireAdmin } from "@/lib/utils";
import { createProduct, getProducts } from "@/services/product.service";
import { NextRequest } from "next/server";

//get all products
export async function GET(req: NextRequest) {

    //get search params from url in 2 ways
    //const { searchParams } = new URL(req.url)
    const searchParams = req.nextUrl.searchParams;
    const filters = {
        category: searchParams.get("category")||undefined,
        sort: searchParams.get("sort")||undefined,
        search: searchParams.get("q")||undefined
    }

    try {
        const products = await getProducts(filters)
        return Response.json(products)

    } catch (error) {
        console.log("/GET api/products error:", error)
        return Response.json({ error: "can’t get products" }, { status: 500 })
    }

}

//post product (admin only)
export async function POST(req: NextRequest) {
    const { error } = await requireAdmin();
    if (error) return error;
    const body = await req.json()
    try {
        const product = await createProduct(body)
        return Response.json(product)
    } catch (error) {
        console.log("/Post api/products error:", error)
        return Response.json({ error: "can’t create product" }, { status: 500 })
    }

}