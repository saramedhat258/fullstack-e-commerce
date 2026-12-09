import Image from "next/image";
import Link from "next/link";

export type CartItem = {
    item: {
        _id: string;
        qty: number;
        price: number;
        product: {
            _id: string;
            name: string;
            slug: string;
            thumbnail: string;
            price: number;
            category: string;
            color?: string;
            size?: string;
        };
    }
}

function CartItem({ item }: CartItem) {
    const cartItem = item;
    const p = cartItem.product;

    if (!p) return null;

    const price = cartItem.price || p.price || 0;

    return (
        <div className="card p-5 flex flex-col min-[550px]:grid min-[550px]:grid-cols-[minmax(0,1fr)_160px] min-[550px]:gap-6 gap-5 items-center">

            {/* Product Info */}
            <div className="min-[550px]:flex-row flex flex-col gap-2 items-center w-full min-w-0">

                <Link
                    href={`/products/${p.slug}`}
                    className="cursor-pointer relative inline-block shrink-0 min-[550px]:w-24 min-[550px]:h-24 w-full h-40 rounded-xl overflow-hidden bg-gray-50"
                >
                    <Image
                        src={p.thumbnail || ""}
                        alt={p.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                    />
                </Link>

                {/* Desktop Product Info */}
                <div className="min-[550px]:inline-block hidden min-w-0">
                    <Link
                        href={`/products/${p.slug}`}
                        className="cursor-pointer font-semibold text-ink hover:text-brand transition-colors line-clamp-2"
                    >
                        {p.name}
                    </Link>

                    <p className="text-brand text-xs mt-1">
                        {p.category}
                    </p>

                    {(p.color || p.size) && (
                        <p className="text-xs mt-1">
                            {[p.color, p.size].filter(Boolean).join(" | ")}
                        </p>
                    )}
                </div>

                {/* Mobile Product Info + Price */}
                <div className="min-[550px]:hidden flex w-full justify-between items-center">

                    <div className="min-w-0">
                        <Link
                            href={`/products/${p.slug}`}
                            className="cursor-pointer font-semibold text-ink hover:text-brand transition-colors line-clamp-2"
                        >
                            {p.name}
                        </Link>

                        <p className="text-brand text-xs mt-1">
                            {p.category}
                        </p>

                        {(p.color || p.size) && (
                            <p className="text-xs mt-1">
                                {[p.color, p.size].filter(Boolean).join(" | ")}
                            </p>
                        )}
                    </div>

                    <div className="text-right shrink-0">
                        <p className="font-bold text-ink">
                            ${(price * cartItem.qty).toFixed(2)}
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
                        {cartItem.qty}
                    </span>

                    <button className="cursor-pointer w-7 h-7 flex items-center justify-center hover:bg-cream rounded-lg transition-colors font-bold text-sm">
                        +
                    </button>

                </div>

                {/* Price + Delete */}
                <div className="flex items-center gap-7">

                    {/* Desktop Price */}
                    <p className="hidden min-[550px]:block font-bold text-ink">
                        ${(price * cartItem.qty).toFixed(2)}
                    </p>

                    {/* Delete Button */}
                    <button className="text-red-500 hover:text-red-700 cursor-pointer">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M10 11v6" />
                            <path d="M14 11v6" />
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                            <path d="M3 6h18" />
                            <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                    </button>

                </div>

            </div>

        </div>
    );
}

export default CartItem;
