"use client";
import { Input } from "@/app/components/ui";
import { IAddress } from "@/app/types/types";
import { Dispatch, SetStateAction } from "react";
import { addressErrorFields } from "./CheckoutActions";

type ShippingProps = {
    fieldsErr: addressErrorFields,
    address: IAddress,
    setAddress: Dispatch<SetStateAction<{
        phone: string;
        street: string;
        building?: string;
        city: string;
        postalCode?: string;
        country: string;
    }>>
}

export default function ShippingAddressForm({ fieldsErr, address, setAddress }: ShippingProps) {
    console.log(address)
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setAddress((prev)=>({ ...prev, [e.target.name]: e.target.value }))
    }

    return (
        <section className="card p-6">
            <h2 className="text-xl font-semibold mb-6">
                Shipping Address
            </h2>

            <div className="space-y-5">

                <Input
                    label="Phone Number"
                    value={address.phone}
                    placeholder="Enter your phone number"
                    name="phone"
                    onChange={handleChange}
                    error={fieldsErr.phone}
                />

                <Input
                    label="Street Address"
                    value={address.street}
                    placeholder="Street name and address"
                    name="street"
                    onChange={handleChange}
                    error={fieldsErr.street}
                />

                <Input
                    label="Building / Apartment"
                    value={address.building ?? ""}
                    placeholder="Building number, floor, apartment"
                    name="building"
                    onChange={handleChange}
                    error={undefined}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                        label="City"
                        value={address.city}
                        placeholder="Enter your city"
                        name="city"
                        onChange={handleChange}
                        error={fieldsErr.city}
                    />

                    <Input
                        label="Postal Code"
                        value={address.postalCode ?? ""}
                        placeholder="Enter postal code"
                        name="postalCode"
                        onChange={handleChange}
                        error={undefined}
                    />
                </div>

                <Input
                    label="Country"
                    value={address.country}
                    placeholder="Enter your country"
                    name="country"
                    onChange={handleChange}
                    error={fieldsErr.country}
                />
            </div>
        </section>
    );
}