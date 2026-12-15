import { PopulatedCartItem } from "@/app/types/types";
import { getSession } from "@/lib/utils";
import { deleteCartItem } from "@/services/cart.service";
import Image from "next/image";
import Link from "next/link";
import DeleteBtn from "./DeleteBtn";


async function CartItem(item: PopulatedCartItem) {
    const cartItem = item;
    const product = cartItem?.productId
    const price = cartItem?.price;
    const qty = cartItem?.quantity
    const selectedOptions =
        cartItem?.selectedOptions instanceof Map
            ? Array.from(cartItem.selectedOptions.entries())
            : Object.entries(cartItem.selectedOptions ?? {});

    return (
        <div className="card p-5 flex flex-col min-[550px]:grid min-[550px]:grid-cols-[minmax(0,1fr)_160px] min-[550px]:gap-6 gap-5 items-center">

            {/* Product Info */}
            <div className="min-[550px]:flex-row flex flex-col gap-2 items-center w-full min-w-0">

                <Link
                    href={`/products/${product?._id}`}
                    className="cursor-pointer relative inline-block shrink-0 min-[550px]:w-24 min-[550px]:h-24 w-full h-40 rounded-xl overflow-hidden bg-gray-50"
                >
                    <Image
                        src={product?.thumbnail || ""}
                        alt={product?.title}
                        fill
                        sizes="96px"
                        className="object-cover"
                    />
                </Link>

                {/* Desktop Product Info */}
                <div className="min-[550px]:inline-block hidden min-w-0">
                    <Link
                        href={`/products/${product?._id}`}
                        className="cursor-pointer font-semibold text-ink hover:text-brand transition-colors line-clamp-2"
                    >
                        {product?.title}
                    </Link>

                    <p className="text-brand text-xs mt-1">
                        {product?.category?.title}
                    </p>

                    {
                        selectedOptions.length > 0 && (
                            <p className="text-xs mt-1">
                                {selectedOptions.map(([, value]) => value).join(" | ")}
                            </p>
                        )
                    }
                </div>

                {/* Mobile Product Info + Price */}
                <div className="min-[550px]:hidden flex w-full justify-between items-center">

                    <div className="min-w-0">
                        <Link
                            href={`/products/${product?._id}`}
                            className="cursor-pointer font-semibold text-ink hover:text-brand transition-colors line-clamp-2"
                        >
                            {product?.title}
                        </Link>

                        <p className="text-brand text-xs mt-1">
                            {product?.category?.title}
                        </p>

                        {selectedOptions.length > 0 && (
                            <p className="text-xs mt-1">
                                {selectedOptions.map(([, value]) => value).join(" | ")}
                            </p>
                        )}

                    </div>

                    <div className="text-right shrink-0">
                        <p className="font-bold text-ink">
                            ${(price * qty).toFixed(2)}
                        </p>
                    </div>

                </div>
            </div>

            {/* Quantity + Price + Delete */}
            <div className="flex w-full min-[550px]:w-40 justify-between min-[550px]:justify-center items-center min-[550px]:flex-col min-[550px]:gap-3">

                {/* Quantity Controls */}
                <div className="flex items-center gap-2 border border-border rounded-xl p-0.5">

                    <button className="cursor-pointer w-7 h-7 flex items-center justify-center hover:bg-cream rounded-lg transition-colors font-bold text-sm">
                        −
                    </button>

                    <span className="w-6 text-center text-sm font-bold">
                        {qty}
                    </span>

                    <button className="cursor-pointer w-7 h-7 flex items-center justify-center hover:bg-cream rounded-lg transition-colors font-bold text-sm">
                        +
                    </button>

                </div>

                {/* Price + Delete */}
                <div className="flex items-center gap-7">

                    {/* Desktop Price */}
                    <p className="hidden min-[550px]:block font-bold text-ink">
                        ${(price * qty).toFixed(2)}
                    </p>

                    {/* Delete Button */}
                    <DeleteBtn itemId={cartItem?._id.toString()}/>

                </div>

            </div>

        </div>
    );
}

export default CartItem;
