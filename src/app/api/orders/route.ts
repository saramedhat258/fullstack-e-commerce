import { requireUser } from "@/lib/utils";
import { addressSchema } from "@/lib/validations/userData";
import { createCODOrder, OrderServiceError } from "@/services/order.service";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const { session, error } = await requireUser();

        if (error) return error;

        const userId = session?.user?.id;

        if (!userId) {
            return NextResponse.json(
                { success: false, message: "User ID not found" },
                { status: 401 }
            );
        }

        const body = await req.json();
        console.log(body)

        const parsedAddress = addressSchema.safeParse(body?.address);
        if (!parsedAddress.success) {
            const firstIssue = parsedAddress.error.issues[0]?.message ?? "Invalid shipping address";
            console.log(parsedAddress)
            throw new OrderServiceError(firstIssue, 400);
        }

        const order = await createCODOrder({
            userId,
            address: parsedAddress.data,
        });

        return NextResponse.json(
            {
                success: true,
                message: "Order created successfully",
                order
            },
            { status: 201 }
        );

    } catch (error) {
        if (error instanceof OrderServiceError) {
            return NextResponse.json(
                {
                    success: false,
                    message: error.message
                },
                { status: error.status }
            );
        }

        console.error("Create COD Order Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Internal Server Error"
            },
            { status: 500 }
        );
    }
}