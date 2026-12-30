"use client";

import { Input } from "@/app/components/ui";

const address = {
    fullName: "Sara Medhat",
    phone: "01012345678",
    street: "123 Main Street",
    building: "Building 5, Apartment 12",
    city: "Mansoura",
    postalCode: "35511",
    country: "Egypt",
};

export default function ShippingAddressForm() {
    return (
        <section className="card p-6">
            <h2 className="text-xl font-semibold mb-6">
                Shipping Address
            </h2>

            <div className="space-y-5">
                <Input
                    label="Full Name"
                    defaultValue={address.fullName}
                    placeholder="Enter your full name"
                    error={undefined}
                />

                <Input
                    label="Phone Number"
                    defaultValue={address.phone}
                    placeholder="Enter your phone number"
                    error={undefined}
                />

                <Input
                    label="Street Address"
                    defaultValue={address.street}
                    placeholder="Street name and address"
                    error={undefined}
                />

                <Input
                    label="Building / Apartment"
                    defaultValue={address.building}
                    placeholder="Building number, floor, apartment"
                    error={undefined}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                        label="City"
                        defaultValue={address.city}
                        placeholder="Enter your city"
                        error={undefined}
                    />

                    <Input
                        label="Postal Code"
                        defaultValue={address.postalCode}
                        placeholder="Enter postal code"
                        error={undefined}
                    />
                </div>

                <Input
                    label="Country"
                    defaultValue={address.country}
                    placeholder="Enter your country"
                    error={undefined}
                />
            </div>
        </section>
    );
}