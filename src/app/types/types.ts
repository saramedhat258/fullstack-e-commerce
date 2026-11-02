import mongoose from "mongoose";

//navbar & footers
export interface LinkItem {
    href: string;
    label: string;
}

export const links: LinkItem[] = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/cart", label: "Cart" },
    { href: "/profile", label: "Profile" },
    { href: "/wishlist", label: "Wishlist" },
];

//user 
export interface IUser {
    name?: string,
    email: string,
    avatar?: string,
    isVerified: boolean,
    isActive: boolean,
    password?: string,
    addresses: IAddress[],
    role: 'customer' | 'admin',
    token: string
}

//product
export interface IVariant {
    size: string,
    color: string,
    stock: number
}
export interface IProduct {
    _id?: mongoose.Types.ObjectId,
    title: string,
    desc: string,
    price: number,
    comparePrice?: number,
    category: mongoose.Types.ObjectId | ICategory,
    totalStock: number,
    variants?: IVariant[],
    thumbnail: string,
    images: string[],
    isActive: boolean
}

//category
export interface ICategory {
    title: string,
}

//wishlist
export interface Iwishlist {
    user: mongoose.Types.ObjectId,
    products: mongoose.Types.ObjectId[]
}

//cart 
export interface ICartItem {
    productId: mongoose.Types.ObjectId,
    price: number,
    quantity: number,
    size?: string,
    color?: string
}
export interface ICart {
    userId: mongoose.Types.ObjectId
    products: ICartItem[],
    totalPrice: number,
    totalQuantity: number,
}

//order

export interface IOrderPro {
    proID: mongoose.Types.ObjectId
    title: string,
    quantity: number,
    price: number,
    size?: string,
    color?: string
}

export interface IAddress {
    country: string,
    phone: string,
    city: string,
    street: string,
    building?: string,
    postalCode?: string,
}

export interface IOrder {
    user: mongoose.Types.ObjectId,
    orderDetails: IOrderPro[],
    paymentMethod: "cash" | "card" | "paypal",
    status: "pending" | "paid" | "shipped" | "delivered",
    address: IAddress,
    totalPrice: number;
}


