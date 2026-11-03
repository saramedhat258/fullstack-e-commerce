import { ConnectDB } from "@/lib/db"
import Category from "@/models/Category"

type CategoryData = Record<string, unknown>
// GET ALL ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
export async function getCategories() {
    await ConnectDB()
    const categories = await Category.find()
    return categories
}

// GET ONE ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
export async function getCategory(id: string) {
    await ConnectDB()
    const category = await Category.findById(id)
    return category
}

//POST /////////////////////////////////////////////////////////////////////////////////////////////////////////////////
export async function createCategory(body: CategoryData) {
    await ConnectDB()
    const category = await Category.create(body)
    return category
}

//PUT ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
export async function updateCategory(body: CategoryData, id: string) {
    await ConnectDB()
    const category = await Category.findByIdAndUpdate(id, body, { new: true })
    return category
}

//DELETE ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
export async function deleteCategory(id: string) {
    await ConnectDB()
    await Category.findByIdAndDelete(id)
}
