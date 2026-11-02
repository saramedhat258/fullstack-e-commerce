import { withAuth } from "next-auth/middleware";

export default withAuth(
    function middleware() { },
    {
        callbacks: {
            authorized: ({ token }) => !!token,
        },
    }
);

export const config = {
    matcher: [
        "/profile/:path*",
        "/cart/:path*",
        "/checkout/:path*",
        "/wishlist/:path*",
        "/admin/:path*",
    ],
};