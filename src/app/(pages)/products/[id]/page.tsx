/* eslint-disable @typescript-eslint/no-explicit-any */
import { getSession, serializeProduct } from "@/lib/utils";
import { getProductByID } from "@/services/product.service";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductActions from "./ProductActions";
import { getUserWishlist } from "@/services/wishlist.service";
import { ToastProvider } from "@/lib/context/ToastContext";

export default async function ProductPage({ params }: any) {
    //must use await to get params.id before fetch, otherwise it will be undefined because its a promise
    const { id } = await params;
    const product = await getProductByID(id);
    if (!product) {
        notFound();
    }

    const session = await getSession();
    let initialInWishlist = false;
    if (session?.user?.id) {
        const wishlist = await getUserWishlist(session.user.id);
        const ids: string[] = (wishlist?.products || []).map(
            (p: { _id: string } | string) =>
                typeof p === "string" ? p : String(p._id)
        );
        initialInWishlist = ids.includes(String(id));
    }

    const discountPct =
        product.comparePrice && product.comparePrice > product.price
            ? Math.round(
                ((product.comparePrice - product.price) /
                    product.comparePrice) *
                100
            )
            : 0;

    const serializedProduct = serializeProduct(product);

    return (
        <ToastProvider>
            <div className="max-w-7xl w-full mx-auto px-6 py-10">
                {/* Breadcrumb */}
                <div className="text-sm text-muted mb-6">
                    <Link href="/">Home</Link> /{" "}
                    <Link href="/products">Products</Link> /{" "}
                    <span className="text-ink">{serializedProduct.title}</span>
                </div>

                <ProductActions
                    product={serializedProduct}
                    initialInWishlist={initialInWishlist}
                >
                    {/* Static product info rendered on the server */}
                    {serializedProduct.category && (
                        <p className="text-xs text-muted uppercase mb-2">
                            {serializedProduct.category.title}
                        </p>
                    )}

                    <h1 className="text-2xl font-bold text-ink mb-3">
                        {serializedProduct.title}
                    </h1>

                    {/* Price */}
                    <div className="flex items-center gap-3 mb-4">
                        <span className="text-2xl font-black text-brand">
                            ${serializedProduct.price?.toFixed(2)}
                        </span>

                        {serializedProduct.comparePrice !== undefined &&
                            serializedProduct.comparePrice > serializedProduct.price && (
                                <span className="line-through text-muted">
                                    ${serializedProduct.comparePrice?.toFixed(2)}
                                </span>
                            )}

                        {discountPct > 0 && (
                            <span className="text-sm bg-brand text-white px-2 py-1 rounded-lg">
                                -{discountPct}%
                            </span>
                        )}
                    </div>

                    {/* Description */}
                    <p className="text-muted text-sm leading-relaxed mb-6">
                        {serializedProduct.desc}
                    </p>
                </ProductActions>
            </div>
        </ToastProvider>
    );
}