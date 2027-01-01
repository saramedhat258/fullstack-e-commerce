
import { PopulatedCartItem } from "@/app/types/types";
import Image from "next/image";

export default function OrderSummary({ products }: { products: PopulatedCartItem[] }) {
    const subtotal = products?.reduce(
        (total: number, item: PopulatedCartItem) =>
            total + Number(item.productId?.price ?? 0) * item.quantity,
        0
    ) || 0;
    const shippingFee = subtotal >= 100 ? 0 : 10;
    const total = subtotal + shippingFee;
    return (
        <section className="card p-5">
            <h2 className="text-xl font-semibold mb-5">
                Order Summary
            </h2>

            {/* Products Horizontal Scroll */}
            <div className="overflow-x-auto pb-3 product-scrollbar">
                <div className="flex gap-4 w-max">
                    {products.map((item) => {
                        const cartItem = item.productId;
                        return (
                            <div
                                key={item._id}
                                className="w-24 shrink-0"
                            >
                                {/* Product Image */}
                                <div className="relative aspect-square rounded-xl overflow-hidden bg-muted">
                                    <Image
                                        src={cartItem?.thumbnail||""}
                                        alt={cartItem?.title}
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
                                <p className="font-medium text-sm mt-1 text-center">
                                    {cartItem.price.toLocaleString()} EGP
                                </p>
                            </div>
                        )
                    })}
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
