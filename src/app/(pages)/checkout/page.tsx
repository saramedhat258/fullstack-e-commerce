import CheckoutActions from "@/app/components/checkout/CheckoutActions";
import OrderSummary from "@/app/components/checkout/OrderSummary";
import { getSession } from "@/lib/utils";
import { getUserCart } from "@/services/cart.service";
import { redirect } from "next/navigation";

export default async function CheckoutPage() {
    const session = await getSession();
    if (!session?.user?.id) redirect("/login?callbackUrl=/checkout");

    let cart;
    try {
        cart = await getUserCart(session.user.id);
    } catch {
        redirect("/cart");
    }
    if (!cart.products?.length) redirect("/cart");

    return (
        <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-10">

            <h1 className="section-title mb-8">
                Checkout
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
                {/* Order Summary */}
                <div className="order-1 lg:col-start-3 lg:row-start-1">
                    <OrderSummary products={cart.products} />
                </div>
                <CheckoutActions userId={session.user.id} />
            </div>
        </main>
    );
}
