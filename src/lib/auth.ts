/* eslint-disable @typescript-eslint/no-explicit-any */
import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { ConnectDB } from "./db";
import User from "@/models/User";

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: "credentials",
            credentials: {
                email: {},
                password: {},
            },

            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    throw new Error("Missing credentials");
                }
                await ConnectDB();
                const user = await User.findOne({ email: credentials.email }).select("+password");

                if (!user) throw new Error("there is no account for this email, please create account first");
                if (!user.password) throw new Error("This email is registered with Google. Please sign in with Google instead.");
                // TODO: re-enable once email verification is built
                // if (!user.isVerified) throw new Error("Please verify your email first");
                if (!user.isActive) throw new Error("Your account has been suspended");
                
                const ok = await user.comparePassword(credentials.password);
                if (!ok) {
                    throw new Error("Invalid email or password");
                }

                return {
                    id: user._id.toString(),
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    image: user.avatar,
                };
            },
        }),

        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
    ],

    callbacks: {
        async signIn({ user, account }) {
            if (account?.provider === "google") {
                await ConnectDB();
                let dbUser = await User.findOne({ email: user.email });
                if (!dbUser) {
                    dbUser = await User.create({
                        name: user.name,
                        email: user.email,
                        avatar: user.image,
                        isVerified: true,
                        role: "customer",
                    });
                }

                if (!dbUser.isActive) return false;
                // attach db data
                (user as any).id = dbUser._id.toString();
                (user as any).role = dbUser.role;
            }
            return true;
        },

        async jwt({ token, user }) {
            if (user) {
                token.id = (user as any).id;
                token.role = (user as any).role;
            }
            return token;
        },

        async session({ session, token }) {
            if (session.user) {
                (session.user as any).id = token.id;
                (session.user as any).role = token.role;
            }
            return session;
        },
    },

    pages: {
        signIn: "/login",
        error: "/login",
    },

    session: {
        strategy: "jwt",
    },
};

// Note: in NextAuth v4, this file should ONLY export `authOptions`.
// The actual NextAuth(authOptions) call happens once, inside the API route
// at src/app/api/auth/[...nextauth]/route.ts — not here.