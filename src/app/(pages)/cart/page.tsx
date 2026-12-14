import CartItem from "@/app/components/cart/CartItem";
import { getSession } from "@/lib/utils";
import { getUserCart } from "@/services/cart.service";
import Link from "next/link";

export default async function CartPage() {
    //COMPLETE:
    const session = await getSession()
    let cart
    if(session){
        cart=await getUserCart(session?.user?.id)
    }
    console.log('cart data:',cart.products[0])

    // Temporary data for UI preview
    const items = [
        {
            _id: "1",
            qty: 2,
            price: 49.99,
            product: {
                _id: "101",
                name: "Product Name",
                slug: "product-name",
                thumbnail: "https://media.istockphoto.com/id/911192004/photo/car-view.jpg?s=1024x1024&w=is&k=20&c=1QbpXKBV1hTvaFN1uHEJj-sxjnPS68r936v1jt-_g8c=",
                price: 49.99,
                category:"Men Clothes",
                color:"red",
                size:"XL"
            },
        },
        {
            _id: "2",
            qty: 1,
            price: 29.99,
            product: {
                _id: "102",
                name: "Another Product",
                slug: "another-product",
                thumbnail: "https://media.istockphoto.com/id/911192004/photo/car-view.jpg?s=1024x1024&w=is&k=20&c=1QbpXKBV1hTvaFN1uHEJj-sxjnPS68r936v1jt-_g8c=",
                price: 29.99,
                category:"Men Clothes"
            },
        },
    ];

    // Temporary summary data
    const subtotal = 129.97;
    const shipping = 0;
    const tax = 10.40;
    const total = 140.37;

    return (
        <div className="max-w-6xl w-full mx-auto px-6 py-10"> <h1 className="section-title mb-8">Shopping Cart</h1>
            {items.length === 0 ? (
                <div className="text-center py-24">
                    <p className="text-6xl mb-4">🛒</p>
                    <h2 className="text-xl font-bold text-ink mb-2">
                        Your cart is empty
                    </h2>
                    <p className="text-muted mb-6">
                        Add some products to get started.
                    </p>
                    <Link href="/products" className="btn-primary">
                        Browse Products
                    </Link>
                </div>
            ) : (
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Items */}
                    <div className="flex-1 space-y-4">
                        {items.map((item) => {
                            return (
                                <CartItem key={item._id} item={item}/>
                            );
                        })}
                    </div>

                    {/* Summary */}
                    <div className="w-full lg:w-96 shrink-0">
                        <div className="card p-6 sticky top-24">
                            <h2
                                className="font-black text-ink text-lg mb-5"
                                style={{ fontFamily: "Georgia,serif" }}
                            >
                                Order Summary
                            </h2>

                            <div className="space-y-3 text-sm mb-5">
                                <div className="flex justify-between">
                                    <span className="text-muted">Subtotal</span>
                                    <span className="font-semibold">
                                        ${subtotal.toFixed(2)}
                                    </span>
                                </div>

                                <div className="flex justify-between">
                                    <span className="text-muted">Shipping</span>
                                    <span
                                        className={
                                            shipping === 0
                                                ? "text-green-600 font-semibold"
                                                : "font-semibold"
                                        }
                                    >
                                        {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                                    </span>
                                </div>

                                <div className="flex justify-between">
                                    <span className="text-muted">Tax (8%)</span>
                                    <span className="font-semibold">
                                        ${tax.toFixed(2)}
                                    </span>
                                </div>

                                <div className="flex justify-between text-base font-black text-ink border-t border-border pt-3">
                                    <span>Total</span>
                                    <span className="text-brand">
                                        ${total.toFixed(2)}
                                    </span>
                                </div>
                            </div>

                            {shipping > 0 && (
                                <p className="text-xs text-muted mb-4">
                                    Add ${(50 - subtotal).toFixed(2)} more for free shipping
                                </p>
                            )}

                            <Link
                                href="/checkout"
                                className="block w-full text-center py-3 rounded-full bg-brand text-white font-semibold text-sm hover:bg-brand-light transition-colors"
                            >
                                Proceed to Checkout →
                            </Link>

                            <Link
                                href="/products"
                                className="block w-full text-center text-xs text-muted hover:text-ink mt-3 transition-colors"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </div>


    );
}
