"use client";

import Link from "next/link";
import { Input, Button } from "@/app/components/ui";
import React, { useState } from "react";
import { signIn } from "next-auth/react";

export default function RegisterPage() {
    type ErrorFields = {
        name?: string[],
        email?: string[],
        password?: string[],
        confirmPassword?: string[]
    }
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    })
    const [formError, setFormError] = useState("")
    const [fieldsErrors, setFieldsErrors] = useState<ErrorFields>({})
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)

    const handleGoogle = () => { signIn("google", { callbackUrl: "/products" }) }

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        setLoading(true)
        setFormError("")
        setFieldsErrors({})

        //use register api route
        const res = await fetch(`http://localhost:3000/api/auth/register`,{
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        })
        const data = await res.json()
        setLoading(false)

        if (!res.ok) {
            if (data.fieldErrors) {
                setFieldsErrors(data.fieldErrors)
            } else {
                setFormError(data.error || "Something went wrong")
            }
            return;
        }
        setSuccess(true)
    }

    if (success) {
        return (
            <div className="card p-8 text-center">
                <div className="text-5xl mb-4">✅</div>
                <h2 className="text-xl font-black text-ink mb-2" style={{ fontFamily: "Georgia, serif" }}>
                    Account created!
                </h2>
                <p className="text-sm text-muted mb-6">You can now sign in with your new account.</p>
                <Link href="/login" className="text-brand font-semibold hover:underline">
                    Go to Sign In →
                </Link>
            </div>
        );
    }

    return (
        <div className="card p-8">
            <h1
                className="text-2xl font-black text-ink mb-1"
                style={{ fontFamily: "Georgia, serif" }}
            >
                Create Account
            </h1>
            <p className="text-sm text-muted mb-8">
                Join LuxeShop today
            </p>
            {
                formError &&
                <div className="mb-5 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
                    ⚠️ {formError}
                </div>
            }

            <form className="space-y-4" onSubmit={handleSubmit}>
                <Input
                    label="Full Name"
                    placeholder="John Doe"
                    name="name"
                    value={form.name}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, name: e.target.value })}
                    error={fieldsErrors.name?.[0]} />

                <Input
                    label="Email"
                    placeholder="you@example.com"
                    name="email"
                    value={form.email}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, email: e.target.value })}
                    error={fieldsErrors.email?.[0]}
                />

                <Input
                    label="Password"
                    type="password"
                    placeholder="Min. 8 characters"
                    name="password"
                    value={form.password}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, password: e.target.value })}
                    error={fieldsErrors.password?.[0]}
                />

                <Input
                    label="Confirm Password"
                    type="password"
                    placeholder="Repeat password"
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, confirmPassword: e.target.value })}
                    error={fieldsErrors.confirmPassword?.[0]}
                />

                <Button type="submit" className="w-full" loading={loading}>
                    Create Account
                </Button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-3 my-5">
                <div className="flex-1 h-px bg-border"></div>

                <span className="text-xs text-muted">
                    or
                </span>

                <div className="flex-1 h-px bg-border"></div>
            </div>

            {/* Google */}
            <button
                onClick={handleGoogle}
                className="w-full flex items-center justify-center gap-3 py-2.5 px-4 rounded-xl border-2 border-border text-sm font-semibold text-ink hover:bg-cream transition-colors"
            >
                <svg width="18" height="18" viewBox="0 0 24 24">
                    <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                </svg>

                Sign up with Google
            </button>

            <p className="text-center text-sm text-muted mt-6">
                Have an account?{" "}
                <Link
                    href="/login"
                    className="text-brand font-semibold hover:underline"
                >
                    Sign in →
                </Link>
            </p>
        </div>
    );
}