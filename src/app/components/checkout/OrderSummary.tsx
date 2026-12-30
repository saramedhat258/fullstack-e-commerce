"use client";

import Image from "next/image";

const cartItems = [
    {
        _id: "1",
        title: "Classic White T-Shirt",
        thumbnail: "/images/product-1.jpg",
        price: 450,
        quantity: 2,
    },
    {
        _id: "2",
        title: "Casual Sneakers",
        thumbnail: "/images/product-2.jpg",
        price: 1200,
        quantity: 1,
    },
    {
        _id: "3",
        title: "Beige Hoodie",
        thumbnail: "/images/product-3.jpg",
        price: 850,
        quantity: 3,
    },
    {
        _id: "4",
        title: "Black Jacket",
        thumbnail: "/images/product-4.jpg",
        price: 1500,
        quantity: 1,
    },
];

const subtotal = 4650;
const shippingFee = 100;
const total = 4750;

export default function OrderSummary() {
    return (
        <section className="card p-5">
            <h2 className="text-xl font-semibold mb-5">
                Order Summary
            </h2>

            {/* Products Horizontal Scroll */}
            <div className="overflow-x-auto pb-3 product-scrollbar">
                <div className="flex gap-4 w-max">
                    {cartItems.map((item) => (
                        <div
                            key={item._id}
                            className="w-24 shrink-0"
                        >
                            {/* Product Image */}
                            <div className="relative aspect-square rounded-xl overflow-hidden bg-muted">
                                <Image
                                    src={item.thumbnail}
                                    alt={item.title}
                                    fill
                                    sizes="96px"
                                    className="object-cover"
                                />

                                {/* Quantity Badge */}
                                <span className="absolute top-1.5 left-1.5 min-w-6 h-6 px-1.5 rounded-full bg-brand text-white text-xs font-bold flex items-center justify-center shadow">
                                    x{item.quantity}
                                </span>
                            </div>

                            {/* Product Price */}
                            <p className="font-bold text-sm mt-2 text-center">
                                {item.price.toLocaleString()} EGP
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Price Details */}
            <div className="border-t border-border mt-4 pt-4 space-y-3 text-sm">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">
                        Subtotal
                    </span>
                    <span>
                        {subtotal.toLocaleString()} EGP
                    </span>
                </div>

                <div className="flex justify-between">
                    <span className="text-muted-foreground">
                        Shipping Fee
                    </span>
                    <span>
                        {shippingFee.toLocaleString()} EGP
                    </span>
                </div>

                <div className="border-t border-border pt-4 flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="text-brand">
                        {total.toLocaleString()} EGP
                    </span>
                </div>
            </div>
        </section>
    );
}