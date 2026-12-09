/* eslint-disable @typescript-eslint/no-explicit-any */
import { ConnectDB } from "@/lib/db"
import Cart from "@/models/Cart"
import Product from "@/models/Product";

//GET 
export async function getUserCart(userid: string) {
    await ConnectDB()
    const userCart = await Cart.findOne({ userId: userid }).populate("products.productId")
    return userCart;
}

type CartItem = {
    userid: string,
    productId: string,
    quantity: number,
    size?: string,
    color?: string
}

//POST 
export async function addToCart({ userid, productId, quantity, size, color }: CartItem) {
    await ConnectDB()
    let cart = await Cart.findOne({ userId: userid })
    if (!cart) {
        cart = await Cart.create({
            userId: userid,
            products: [],
            totalPrice: 0,
            totalQuantity: 0
        })
    }
    // Don't trust: const { price } = await req.json()
    const product = await Product.findById(productId).select("price")
    const price = product.price  // always use the real price from DB

    const item = cart.products.find((p: any) =>
        p.productId.toString() === productId && p.price === price && p.color === color && p.size === size
    )
    if (item) {
        item.quantity += quantity
    } else {
        cart.products.push({ productId, quantity, price, size, color })
    }
    //to recalc total price and quantity
    await cart.save()
    return cart;
}

//PATCH
export async function editCartItem(userid: string, itemId: string, quantity: number) {
    await ConnectDB()
    const cart = await Cart.findOne({ userId: userid })
    if (!cart) {
        return Response.json(
            { error: "Cart not found" },
            { status: 404 }
        );
    }
    const item = cart.products.find(
        (item: any) => item._id.toString() === itemId
    );
    if (!item) {
        return Response.json(
            { error: "Item not found" },
            { status: 404 }
        );
    }
    if (item) item.quantity = quantity
    await cart.save()
    return cart
}


//DELETE
export async function deleteItem(userid: string, itemId: string) {
    await ConnectDB()
    const cart = await Cart.findOne({ userId: userid })
    if (!cart) {
        return Response.json(
            { error: "Cart not found" },
            { status: 404 }
        );
    }
    cart.products = cart.products.filter((p: any) => p._id.toString() !== itemId)
    await cart.save()
    return cart
}


//TODO: validate stock before add to cart
/* export async function validateStock(productid: string) {
    const product = await Product.findById(productid)
    let availablelStock=product.variants.stock
    availablelStock = product.totalStock
    return availablelStock
} */