import Link from "next/link";
import {
    Check,
    PackageCheck,
    ShoppingBag,
    ArrowRight,
    Truck,
} from "lucide-react";
import { Button } from "@/app/components/ui";
import { getSession } from "@/lib/utils";
import { getUserOrder } from "@/services/order.service";
import { notFound, redirect } from "next/navigation";

export default async function CheckoutSuccessPage({
    searchParams,
}: {
    searchParams: Promise<{ orderId?: string }>;
}) {
    const session = await getSession();
    if (!session?.user?.id) redirect("/login?callbackUrl=/checkout");
    const { orderId } = await searchParams;
    if (!orderId) notFound();

    const order = await getUserOrder(orderId, session.user.id);
    if (!order) notFound();

    return (
        <main className="min-h-[80vh] flex items-center justify-center px-4 py-10">

            <div className="card w-full max-w-2xl p-8 sm:p-10 text-center">

                {/* Success Icon */}
                <div className="relative mx-auto w-24 h-24 mb-5">
                    <div className="absolute inset-0 bg-brand/10 rounded-full animate-pulse" />

                    <div className="absolute inset-3 bg-brand rounded-full flex items-center justify-center shadow-lg">
                        <Check
                            size={42}
                            strokeWidth={3}
                            className="text-white"
                        />
                    </div>
                </div>

                {/* Heading */}
                <span className="text-sm font-semibold text-brand uppercase tracking-widest">
                    Order Confirmed
                </span>

                <h1 className="section-title mt-3 mb-3">
                    Thank You for Your Order!
                </h1>

                <p className="text-muted-foreground text-sm leading-6 max-w-sm mx-auto">
                    Your order has been placed successfully.
                </p>

                {/* Order Details */}
                <div className="bg-muted/50 rounded-2xl p-5 mt-8 text-left space-y-4">

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-brand/10 flex items-center justify-center">
                                <PackageCheck
                                    size={20}
                                    className="text-brand"
                                />
                            </div>

                            <div>
                                <p className="text-xs text-muted-foreground">
                                    Order Number
                                </p>
                                <p className="font-bold text-sm">
                                    #{String(order._id).slice(-8).toUpperCase()}
                                </p>
                            </div>
                        </div>

                        <span className="text-xs font-semibold text-brand bg-brand/10 px-3 py-1.5 rounded-full">
                            Confirmed
                        </span>
                    </div>

                    <div className="border-t border-border" />

                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-brand/10 flex items-center justify-center">
                            <Truck
                                size={20}
                                className="text-brand"
                            />
                        </div>

                        <div>
                            <p className="text-xs text-muted-foreground">
                                Payment Method
                            </p>
                            <p className="font-semibold text-sm">
                                {order.paymentMethod === "cod" ? "Cash on Delivery" : order.paymentMethod}
                            </p>
                        </div>
                    </div>

                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 mt-8">

                    <Link href="/products" className="flex-1">
                        <Button className="w-full h-12"  loading={undefined}>
                            <ShoppingBag size={18} />
                            Continue Shopping
                        </Button>
                    </Link>

                    <Link href="/orders" className="flex-1">
                        <Button
                            variant="outline"
                            className="w-full h-12" loading={undefined}                        >
                            View My Orders
                            <ArrowRight size={18} />
                        </Button>
                    </Link>

                </div>

                <p className="text-xs text-muted-foreground mt-7">
                    Thank you for shopping with us!
                </p>

            </div>
        </main>
    );
}
