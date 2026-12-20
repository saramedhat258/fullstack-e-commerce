/* eslint-disable @typescript-eslint/no-explicit-any */
import { ConnectDB } from "@/lib/db"
import Cart from "@/models/Cart"
import Product from "@/models/Product"
import Wishlist from "@/models/Wishlist"
import mongoose from "mongoose";

interface ProductFilters {
    category?: string;
    q?: string;
    sort?: string;
}
type ProductData = Record<string, unknown>;

//GET ALL///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
export async function getProducts(filters: ProductFilters = {}) {
    await ConnectDB()
    //query (get only active product)
    const query: any = {
        isActive: true,
    }
    //mongoose queries
    if (filters.q?.trim())
        query.title = {
            $regex: filters.q,
            $options: "i"
        }
    if (filters.category)
        query.category = filters.category
    let sortOption = {}
    if (filters.sort === "ascending") {
        sortOption = { price: 1 }
    }
    if (filters.sort === "descending") {
        sortOption = { price: -1 }
    }

    const products = await Product.find(query)
        .populate("category")
        .sort(sortOption)
        .lean()

    return products;
}

//GET ONE ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
export async function getProductByID(id: string) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return null;
    }
    await ConnectDB()
    const product = await Product.findById(id).populate("category").lean()
    return product;
}

//POST ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
export async function createProduct(body: ProductData) {
    await ConnectDB()
    const product = await Product.create(body)
    return product;
}

//Patch /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
export async function updateProduct(body: ProductData, id: string) {
    await ConnectDB()
    const updatedProduct = await Product.findByIdAndUpdate(id, body, { new: true })
    return updatedProduct
}

//DELETE ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
export async function deleteProduct(id: string) {
    await ConnectDB()
    await Product.findByIdAndDelete(id)
    //find product in cart delete it and recalculate quantity and total price
    const carts = await Cart.find({ "products.productId": id });
    for (const cart of carts) {
        cart.products = cart.products.filter((item: any) => item.productId.toString() !== id)
        cart.totalQuantity = cart.products.reduce((total: number, item: any) => total + item.quantity, 0)
        cart.totalPrice = cart.products.reduce((total: number, item: any) => total + item.price * item.quantity, 0)
        await cart.save()
    }
    //find product in wishlist and delete it 
    await Wishlist.findOneAndDelete({ products: id });
}