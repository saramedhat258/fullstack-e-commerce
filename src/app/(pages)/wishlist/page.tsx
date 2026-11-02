/* eslint-disable @typescript-eslint/no-explicit-any */
import ProductCard from "@/app/components/shop/ProductCard";
import { getSession, getUserWishlist } from "@/lib/utils";
import Link from "next/link";


async function WishlistPage() {
    const session = await getSession();
    let wishlistIds: string[] = []
    let products:object[]=[]
    if (session) {
        const wishlist = await getUserWishlist(session?.user?.id)
        wishlistIds = (wishlist?.products || []).map((id: any) => id.toString());
        products = wishlist?.products || []
    }

    return (
        <div className="max-w-7xl w-full mx-auto px-6 py-10">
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
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {products.map((p: any) =>
                            <ProductCard key={p._id} product={p} wishlist={wishlistIds} />
                        )}
                    </div>
                </>
            )}
        </div>
    )
}

export default WishlistPage