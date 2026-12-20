import Link from 'next/link';
import React from 'react'

function notfound() {
    return (
            <div className="max-w-7xl w-11/12 mx-auto px-6 py-20 text-center">
                <p className="text-5xl font-bold text-ink">Product not found</p>
                <Link href="/products" className="mt-4 inline-block text-brand underline">
                    Back to products
                </Link>
            </div>
        );
}

export default notfound