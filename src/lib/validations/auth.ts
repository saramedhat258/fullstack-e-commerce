import z from "zod"
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$#!%*?&])[A-Za-z\d@$#!%*?&]{8,}$/;

export const registerSchema = z.object({
    name:
        z.string().trim().min(1, "Name is required").max(60, "Name is too long"),

    email:
        z.string().trim().min(1, "Email is required").toLowerCase().email("Please enter a valid email address"),

    password:
        z.string()
            .trim()
            .min(8, "Password must be at least 8 characters").max(100, "Password is too long")
            .regex(passwordRegex, "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"),

    confirmPassword: z.string().min(1, "Confirm password is required"),

}).refine(data => data.password === data.confirmPassword, {
    message: "passwords do not match",
    path: ["confirmPassword"]
})

export type RegisterInput = z.infer<typeof registerSchema>

/////////////////////////////////////////////////////////

export const loginSchema=z.object({
    email:z.string().trim().toLowerCase().min(1, "Email is required").email("Please enter a valid email address"),
    password:z.string().min(8, "password is at least 8 characters").regex(passwordRegex, "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character")
})

export type LoginInput=z.infer<typeof loginSchema>