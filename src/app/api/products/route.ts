/* eslint-disable @typescript-eslint/no-explicit-any */
import { ConnectDB } from "@/lib/db";
import { requireAdmin } from "@/lib/utils";
import Product from "@/models/Product";
import { NextRequest } from "next/server";

//get all products
export async function GET(req: NextRequest) {
    await ConnectDB()
    //get search params from url
    const { searchParams } = new URL(req.url)

    const category = searchParams.get("category")
    const sort = searchParams.get("sort")
    const search = searchParams.get("q")

    //query (get only active product)
    const query:any = {
        isActive: true,
    }

    //mongoose queries

    if (search)
        query.title = {
            $regex: search,
            $options: "i"
        }

    if (category)
        query.category = category

    let sortOption = {}

    if (sort === "ascending") {
        sortOption = { price: 1 }
    }
    if (sort === "descending") {
        sortOption = { price: -1 }
    }

    const products = await Product.find(query)
    .populate("category")
    .sort(sortOption)
    //Response & Request is objects in next
    console.log(products)
    return Response.json(products)
    
}

//post product (admin only)
export async function POST(req: Request) {
    const { error } = await requireAdmin();
    if (error) return error;

    const body = await req.json()
    await ConnectDB()
    const product = await Product.create(body)
    return Response.json(product)
}