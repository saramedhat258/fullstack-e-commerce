import { ConnectDB } from "@/lib/db"
import { generateToken } from "@/lib/utils"
import { registerSchema } from "@/lib/validations/auth"
import User from "@/models/User"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
    try {
        const body = await req.json()

        //validate body fields using zod schema
        const result = registerSchema.safeParse(body)
        if (!result.success) {
            const { fieldErrors } = result.error.flatten()
            return NextResponse.json(
                { error: "validation failed", fieldErrors },
                { status: 422 }
            )
        }

        //get data if it pass validation 
        const { name, email, password } = result.data
        await ConnectDB()

        //check if user already existed
        const exist = await User.findOne({ email })
        if (exist) {
            return NextResponse.json(
                { error: "Email is already registered, please login into your account" },
                { status: 409 }
            )
        }

        //generate token and create user in db
        const token = generateToken()
        await User.create({
            name,
            email,
            password,
            token
        })

        // TODO: re-enable once email verification is built
        /* return NextResponse.json(
            { message: "Account created. Please check your email to verify your account." },
            { status: 201 }
        ); */

        return NextResponse.json(
            { message: "Account created successfully" },
            { status: 201 }
        )

    } catch (err) {
        console.error("Register error:", err);
        return NextResponse.json(
            { error: "Something went wrong. Please try again." },
            { status: 500 }
        );
    }

}