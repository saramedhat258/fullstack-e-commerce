"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "../ui"
import PaymentMethod from "./PaymentMethod"
import ShippingAddressForm from "./ShippingAddressForm"
import { IAddress } from "@/app/types/types";
import { addressSchema } from "@/lib/validations/userData";
import { useRouter } from "next/navigation";

export type addressErrorFields = {
    phone?: string;
    street?: string;
    city?: string;
    country?: string;
}

function CheckoutActions({ userId }: { userId: string | undefined }) {
    const [address, setAddress] = useState<IAddress>({
        phone: "",
        street: "",
        building: "",
        city: "",
        postalCode: "",
        country: "",
    })
    const [paymentMethod, setPaymentMethod] = useState("cod")
    const [fieldsErr, setFieldsErr] = useState<addressErrorFields>({})
    const [loading, setLoading] = useState(false)
    const [submitError, setSubmitError] = useState("")
    const submittingRef = useRef(false)

    const Router=useRouter()

    const getUserAddresses = useCallback(async () => {
        try {
            const response = await fetch(`/api/users/${userId}`, {
                method: "GET"
            })
            const data = await response.json()
            if (!response.ok) {
                throw new Error(data.error)
            }
            console.log(data.data)
            return data.data.addresses
        } catch (error) {
            console.log(error)
        }
    }, [userId])

    useEffect(() => {
        const load = async () => {
            const userAddresses = await getUserAddresses();
            if (userAddresses && userAddresses.length > 0) {
                setAddress(userAddresses[0]);
                console.log(userAddresses)
            }
        };
        load();
    }, [getUserAddresses, userId]);

    const handlePlaceOrder = async () => {
        if (paymentMethod === "kashier") {
            window.alert("Kashier payment is coming soon.");
            return;
        }

        const parsedAddress = addressSchema.safeParse(address);
        if (!parsedAddress.success) {
            const { fieldErrors } = parsedAddress.error.flatten();
            setFieldsErr({
                phone: fieldErrors.phone?.[0],
                street: fieldErrors.street?.[0],
                city: fieldErrors.city?.[0],
                country: fieldErrors.country?.[0],
            });
            return;
        }

        if (submittingRef.current) return;
        submittingRef.current = true;

        let navigatingToSuccess = false;
        try {
            setFieldsErr({})
            setLoading(true)
            setSubmitError("");
            if (paymentMethod === "cod") {
                const response = await fetch('/api/orders', {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ address })
                })
                const data = await response.json();
                if (!response.ok || !data.success || !data.order?._id) {
                    setSubmitError(data.message || "Could not place your order. Please try again.");
                    return;
                }
                Router.push(`/checkout/success?orderId=${encodeURIComponent(data.order._id)}`);
                navigatingToSuccess = true;
            }
        } catch (error) {
            setSubmitError(error instanceof Error ? error.message : "Could not place your order. Please try again.");
        } finally {
            if (!navigatingToSuccess) {
                submittingRef.current = false;
                setLoading(false);
            }
        }
    }

    return (
        <>
            {/* Shipping Address */}
            <div className="order-2 lg:col-span-2 lg:row-start-1">
                <ShippingAddressForm fieldsErr={fieldsErr} address={address} setAddress={setAddress} />
            </div>

            {/* Payment Method */}
            <div className="order-3 lg:col-span-2 lg:row-start-2">
                <PaymentMethod paymentMethod={paymentMethod} setPaymentMethod={setPaymentMethod} />
                {submitError && <p role="alert" className="mt-3 text-sm text-red-600">{submitError}</p>}
                <Button className="w-full h-12 text-base mt-6" onClick={handlePlaceOrder} loading={loading}>
                    Place Order
                </Button>
            </div>
        </>
    )
}

export default CheckoutActions
