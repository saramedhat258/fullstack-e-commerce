import Link from "next/link";
import { Button } from "@/app/components/ui";
import { Home, ShoppingBag } from "lucide-react";

export default function NotFound() {
    return (
        <main className="min-h-[75vh] flex items-center justify-center px-4 py-12">
            <div className="card w-full max-w-lg p-8 sm:p-12 text-center">
                {/* Error Code */}
                <p className="text-7xl sm:text-8xl font-black text-brand tracking-tight">
                    404
                </p>

                <h1 className="text-2xl sm:text-3xl font-bold mt-4">
                    Page Not Found
                </h1>

                <p className="text-muted-foreground text-sm leading-7 mt-3 max-w-sm mx-auto">
                    Oops! The page you&apos;re looking for doesn&apos;t exist
                    or may have been moved. Let&apos;s get you back on track.
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mt-8 justify-center">
                    <Link href="/">
                        <Button className="w-full h-12"  loading={undefined}>
                            <Home size={18} />
                            Back to Home
                        </Button>
                    </Link>

                    <Link href="/products">
                        <Button variant="outline" className="w-full h-12" loading={undefined}>
                            <ShoppingBag size={18} />
                            Explore Products
                        </Button>
                    </Link>
                </div>
            </div>
        </main>
    );
}
