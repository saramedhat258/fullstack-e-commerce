"use client";

import { Banknote } from "lucide-react";


export default function PaymentMethod() {
    return (
        <section className="card p-6">
            <h2 className="text-xl font-semibold mb-5">
                Payment Method
            </h2>

            <div className="border-2 border-brand bg-brand/5 rounded-xl p-2 flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-brand/10 flex items-center justify-center text-1xl shrink-0">
                    <Banknote color="green"/>
                    
                </div>

                <div className="flex-1">
                    <h3 className="font-semibold">
                        Cash on Delivery
                    </h3>

                    <p className="text-sm text-muted-foreground">
                        Pay with cash when your order arrives.
                    </p>
                </div>

                <div className="w-5 h-5 rounded-full border-2 border-brand flex items-center justify-center shrink-0">
                    <div className="w-2.5 h-2.5 rounded-full bg-brand" />
                </div>
            </div>

        </section>
    );
}