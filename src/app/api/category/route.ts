import { ConnectDB } from "@/lib/db";
import { requireAdmin } from "@/lib/utils";
import Category from "@/models/Category";

export async function GET(){
    await ConnectDB()
    const categories = await Category.find()
    return Response.json(categories)
}

export async function POST(req: Request){
    const {error} = await requireAdmin();
    if (error) return error;

    await ConnectDB()
    const body=await req.json()
    const category = await Category.create(body)
    return Response.json(category)
}