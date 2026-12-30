import mongoose from "mongoose";
import { ReactNode } from "react";
import { CircleUserRound, ShoppingCart } from "lucide-react";
//navbar & footers
export interface LinkItem {
    href: string;
    label: string;
    icon?: ReactNode
}

export const links: LinkItem[] = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/wishlist", label: "Wishlist" },
    { href: "/profile", label: "Profile", icon:<CircleUserRound/> },
    { href: "/cart", label:"Cart", icon:<ShoppingCart /> },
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
export type VariantOptions = Record<string, string>;

export interface IVariant {
    _id?: string;
    options: VariantOptions;
    stock: number;
    images?: string[];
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

export interface SerializedProduct {
    _id: string;
    title: string;
    desc: string;
    price: number;
    comparePrice?: number;
    thumbnail?: string;
    totalStock: number;
    images: string[];
    variants?: IVariant[];
    category: {
        _id: string;
        title: string;
    } | null;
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
    quantity: number,
    selectedOptions?: VariantOptions
}
export interface ICart {
    userId: mongoose.Types.ObjectId
    products: ICartItem[],
    totalQuantity: number,
}

export type PopulatedCartItem = {
    _id: string;
    quantity: number;
    productId: {
        _id: string;
        title: string;
        price: number;
        thumbnail?: string;
        category?: {
            title: string;
        } | null;
    };
    selectedOptions?: Record<string, string> | Map<string, string>;
};

//order

export interface IOrderPro {
    proID: mongoose.Types.ObjectId
    title: string,
    quantity: number,
    price: number,
    selectedOptions?: VariantOptions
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
    paymentMethod: "cod" | "kashier",
    paymentStatus: "pending" | "paid" | "failed" | "refunded",
    orderStatus:"pending" | "confirmed" | "shipped" | "delivered",
    address: IAddress,
    subTotal:number,
    totalPrice: number,
    shippingFee:number,
    stockDeducted:boolean
}

interface PopulatedVariant extends Omit<IVariant, "_id"> {
    _id?: mongoose.Types.ObjectId;
}

export interface PopulatedProduct extends Omit<IProduct, "variants"> {
    _id: mongoose.Types.ObjectId;
    variants?: PopulatedVariant[];
}




