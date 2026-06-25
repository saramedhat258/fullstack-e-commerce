/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function ProductFilter({ categories }: any) {

    const router = useRouter();
    //to change the url
    const params = useSearchParams();

    const handleFilterChange = (key: string, value: string) => {
        //create new URLSearchParams object to manipulate query params
        const newParams = new URLSearchParams(params.toString())
        if (value) newParams.set(key, value);
        else newParams.delete(key)

        //push params to url, this will trigger page re-render and fetch new data based on filters
        router.push(`?${newParams.toString()}`)
    }

    const clear = () => {
        router.push('/products')
    }

    const deleteFilter = (key: string) => {
        const newParams = new URLSearchParams(params.toString())
        newParams.delete(key)
        router.push(`?${newParams.toString()}`)
    }

    const price = params.get('sort')
    const category = params.get('category')
    const search = params.get('q')

    const categoryName = categories.find((c: any) => c._id === category)?.title

    const ActiveFilters = price || category || search

    return (
        <div className="bg-white rounded-2xl p-5 mb-8 shadow-sm border border-border">

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">

                {/* 🔍 Search */}
                <input
                    type="text"
                    placeholder="Search products..."
                    value={search || ''}
                    onChange={(e) => handleFilterChange('q', e.target.value)}
                    className="px-4 py-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-brand bg-cream"
                />

                {/* 🏷 Category */}
                <select
                    value={category || ""}
                    onChange={(e) => handleFilterChange('category', e.target.value)}
                    className="px-4 py-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-brand bg-cream capitalize"
                >
                    <option value="">All Categories</option>
                    {categories.map((c: any) => (
                        <option key={c._id} value={c._id} className="capitalize" >
                            {c.title}
                        </option>
                    ))}
                </select>

                {/* 💰 Price */}
                <select
                    value={price || ""}
                    onChange={(e) => handleFilterChange('sort', e.target.value)}
                    className="px-4 py-2.5 rounded-lg border text-sm bg-cream"
                >
                    <option value="">Sort by price</option>
                    <option value="ascending">Low → High</option>
                    <option value="descending">High → Low</option>
                </select>

            </div>

            {ActiveFilters && (
                <div className="flex items-center justify-between mt-4 flex-wrap gap-2">

                    <div className="flex flex-wrap gap-2">

                        {search && (
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-ink text-cream text-xs">
                                {search}
                                <span className="cursor-pointer" onClick={() => deleteFilter('q')}>✕</span>
                            </span>
                        )}


                        {category && (
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-brand text-white text-xs capitalize">
                                {categoryName}
                                <span className="cursor-pointer" onClick={() => deleteFilter('category')}>✕</span>
                            </span>
                        )}


                        {price && (
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gold text-white text-xs">
                                {price === "ascending" ? "Low → High" : "High → Low"}
                                <span className="cursor-pointer" onClick={() => deleteFilter('sort')}>✕</span>
                            </span>
                        )}
                    </div>


                    <button className="text-xs text-muted hover:text-brand underline" onClick={clear}>
                        Clear all
                    </button>
                </div>
            )}
        </div>
    );
}