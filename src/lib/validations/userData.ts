import {z} from "zod"
export const addressSchema=z.object({
    country:z.string().trim().min(1,"Country is required"),
    phone: z.string().trim().min(6,"Phone is required"),
    city: z.string().trim().min(1,"City is required"),
    street: z.string().trim().min(1,"Street is required"),
    building: z.string().trim().optional(),
    postalCode: z.string().trim().optional(),
})

export const updateProfileSchema=z.object({
    name:z.string().trim().min(2,"Name must be at least 2 characters").max(60),
    avatar:z.string().trim().url("Avatar must be a valid URL").optional(),
    addresses:z.array(addressSchema).max(3,"You can save up to 3 addresses").optional(),
    newAddress:addressSchema.optional(),
}).partial() //to make all fields optional

export type updateProfileInput=z.infer<typeof updateProfileSchema> 

export const adminUpdateUserSchema=z.object({
    isActive:z.boolean().optional().default(true),
    role:z.enum(["customer","admin"]).optional()
}).partial() //to make all fields optional

export type adminUpdateInput=z.infer<typeof adminUpdateUserSchema>