/* eslint-disable @typescript-eslint/no-explicit-any */
import ProductFilters from "@/app/components/shop/ProductFilter";
import ProductCard from "@/app/components/shop/ProductCard";
import { getSession, serializeProduct } from "@/lib/utils";
import { getProducts } from "@/services/product.service";
import { getUserWishlist } from "@/services/wishlist.service";
import { ToastProvider } from "@/lib/context/ToastContext";

export const metadata = { title: "Products" };
type ProductParams = {
    searchParams: Promise<{
        category?: string,
        q?: string,
        sort?: string
    }>
}
export default async function ProductsPage({ searchParams }: ProductParams) {

    const categoriesRes = await fetch(`${process.env.NEXTAUTH_URL}/api/category`);
    const categories = categoriesRes.ok ? await categoriesRes.json() : [];

    const params = await searchParams;
    const products = await getProducts(params)

    const total = products.length;
    const pages = Math.ceil(total / 9);
    const currentPage = 1;

    // Fetch wishlist IDs server-side — no client fetch needed
    const session = await getSession();
    let wishlistIds: string[] = []
    if (session) {
        const wishlist = await getUserWishlist(session?.user?.id)
        wishlistIds = (wishlist?.products || []).map(
            (product: any) => product._id.toString()
        );
    }

    const serializedProducts = products.map(serializeProduct);
    console.log(serializedProducts)
    return (
        <ToastProvider>
            <div className="max-w-7xl w-11/12 mx-auto sm:px-6 px-1 py-10">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="section-title">All Products</h1>
                    <p className="text-muted text-sm mt-1">{total} products found</p>
                </div>
                <ProductFilters categories={categories} />
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Grid */}
                    <div className="flex-1">
                        {products.length === 0 ? (
                            <div className="text-center py-20">
                                <p className="text-5xl mb-4">🔍</p>
                                <p className="text-xl font-bold text-ink">No products found</p>
                                <p className="text-muted text-sm mt-2">
                                    Try adjusting your filters or search term.
                                </p>
                            </div>
                        ) : (
                            <>
                                {/* Products Grid */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {serializedProducts.map((p: any) => (
                                        <ProductCard key={p._id} product={p} wishlist={wishlistIds.includes(p._id)} />
                                    ))}
                                </div>
                                {/* Pagination */}
                                {pages > 1 && (
                                    <div className="flex justify-center gap-2 mt-10">
                                        {Array.from({ length: pages }, (_, i) => i + 1).map(
                                            (p) => (
                                                <button
                                                    key={p}
                                                    className={`w-10 h-10 flex items-center justify-center rounded-xl text-sm font-semibold transition-colors ${p === currentPage
                                                        ? "bg-ink text-cream"
                                                        : "bg-white border border-border text-ink hover:border-brand hover:text-brand"
                                                        }`}
                                                >
                                                    {p}
                                                </button>
                                            )
                                        )}
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </ToastProvider>
    );
}
