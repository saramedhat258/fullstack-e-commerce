import { ConnectDB } from "@/lib/db";
import Product from "@/models/Product";

//get all products
export async function GET() {
    await ConnectDB()
    const products = await Product.find().populate("category")
    //Response & Request is objects in next
    return Response.json(products)
}

//post product (admin only)
export async function POST(req: Request) {
    //await requireAdmin(req)
    const body = await req.json()
    await ConnectDB()
    const product = await Product.create(body)
    return Response.json(product)
}