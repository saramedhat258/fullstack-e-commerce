import { requireAdmin } from "@/lib/utils";
import { createCategory, getCategories } from "@/services/category.service";

export async function GET() {
    try {
        const categories = await getCategories()
        return Response.json(categories)
    } catch (error) {
        console.log("/GET api/category error:", error)
        return Response.json({ error: "can’t get categories" }, { status: 500 })
    }
}


export async function POST(req: Request) {
    const { error } = await requireAdmin();
    if (error) return error;
    const body = await req.json()
    try {
        const category = await createCategory(body)
        return Response.json(category)
    } catch (error) {
        console.log("/GET api/category error:", error)
        return Response.json({ error: "can’t create category" }, { status: 500 })
    }

}