import { PopulatedCartItem } from "@/app/types/types";
import Image from "next/image";
import Link from "next/link";
import CartActions from "./CartActions";


async function CartItem(item: PopulatedCartItem) {

    const cartItem = item;
    const product = cartItem?.productId;
    const price = Number(product?.price ?? 0);
    const qty = cartItem?.quantity;
    const selectedOptions =
        cartItem?.selectedOptions instanceof Map
            ? Array.from(cartItem.selectedOptions.entries())
            : Object.entries(cartItem.selectedOptions ?? {});

    return (
        <div className="card p-5 flex flex-col min-[550px]:grid min-[550px]:grid-cols-[minmax(0,1fr)_160px] gap-2 items-center">

            <CartActions qty={qty} itemId={cartItem._id.toString()} price={price} >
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

            </CartActions>

        </div>
    );
}

export default CartItem;
