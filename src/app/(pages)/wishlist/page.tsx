/* eslint-disable @typescript-eslint/no-explicit-any */
import ProductCard from "@/app/components/shop/ProductCard";
import { ToastProvider } from "@/lib/context/ToastContext";
import { getSession, serializeProduct } from "@/lib/utils";
import { getUserWishlist } from "@/services/wishlist.service";
import Link from "next/link";


async function WishlistPage() {
    const session = await getSession();
    let wishlistIds: string[] = []
    let products: object[] = []
    if (session) {
        const wishlist = await getUserWishlist(session?.user?.id)
        products = (wishlist?.products || []).filter(Boolean)
        wishlistIds = products.map((p: any) => String(p?._id ?? p));
    }
    const serializedProducts = products.map(serializeProduct);
    console.log(serializedProducts)
    return (
        <ToastProvider>
            <div className="max-w-6xl w-full mx-auto px-6 py-10">
                {products.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-5xl mb-4">♡</p>
                        <h2 className="text-xl font-bold text-ink mb-2">Your wishlist is empty</h2>
                        <p className="text-muted mb-6">Browse products and tap the heart to save them.</p>
                        <Link href="/products" className="btn-primary">Browse Products</Link>
                    </div>
                ) : (
                    <>
                        <h1 className="section-title mb-8">My Wishlist</h1>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {serializedProducts.map((p: any) =>
                                <ProductCard key={p._id} product={p} wishlist={wishlistIds} />
                            )}
                        </div>
                    </>
                )}
            </div>
        </ToastProvider>

    )
}

export default WishlistPage