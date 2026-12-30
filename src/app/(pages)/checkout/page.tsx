import OrderSummary from "@/app/components/checkout/OrderSummary";
import ShippingAddressForm from "@/app/components/checkout/ShippingAddressForm";
import PaymentMethod from "@/app/components/checkout/PaymentMethod";
import { Button } from "@/app/components/ui";
import Link from "next/link";

export default function CheckoutPage() {
    return (
        <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-10">

            <h1 className="section-title mb-8">
                Checkout
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">

                {/* Order Summary */}
                <div className="order-1 lg:col-start-3 lg:row-start-1">
                    <OrderSummary />
                </div>

                {/* Shipping Address */}
                <div className="order-2 lg:col-span-2 lg:row-start-1">
                    <ShippingAddressForm />
                </div>

                {/* Payment Method */}
                <div className="order-3 lg:col-span-2 lg:row-start-2">
                    <PaymentMethod />
                    <Link href='/checkout/success'>
                        <Button className="w-full h-12 text-base mt-6" loading={undefined}>
                            Place Order
                        </Button>
                    </Link>

                </div>

            </div>
        </main>
    );
}