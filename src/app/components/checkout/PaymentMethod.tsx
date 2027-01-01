"use client";
import { Banknote, CreditCard } from "lucide-react";
import { Dispatch, SetStateAction } from "react";

type paymentProps={
    paymentMethod: string,
    setPaymentMethod: Dispatch<SetStateAction<string>>
}
export default function PaymentMethod({paymentMethod, setPaymentMethod}:paymentProps) {
    const paymentMethods = [
        {
            value: "cod",
            icon: <Banknote color="green" />,
            name: "Cash on Delivery",
            desc: "Pay with cash when your order arrives",
        },
        {
            value: "kashier",
            icon: <CreditCard />,
            name: "Kashier",
            desc: "Pay online using Kashier",
        },
    ];
    return (
        <section className="card p-6">
            <h2 className="text-xl font-semibold mb-5">
                Payment Method
            </h2>
            <div className="flex flex-col gap-5">
                {
                    paymentMethods.map(method =>
                        <div key={method.value} className={`border-2 ${paymentMethod===method.value? "border-brand bg-brand/5":""} rounded-xl p-2 flex items-center gap-2`}>
                            <div className="w-11 h-11 rounded-full bg-brand/10 flex items-center justify-center text-1xl shrink-0">
                                {method.icon}
                            </div>

                            <div className="flex-1">
                                <h3 className="font-semibold">
                                    {method.name}
                                </h3>

                                <p className="text-sm text-muted-foreground">
                                    {method.desc}
                                </p>
                            </div>

                            <input type="radio" name="method" checked={paymentMethod === method.value}
                            onChange={() => setPaymentMethod(method.value)} className="w-5 h-5 rounded-full border-2 accent-brand border-brand flex items-center justify-center shrink-0"/>
                        </div>

                    )
                }
            </div>
        </section>
    );
}
