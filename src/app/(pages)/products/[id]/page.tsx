/* eslint-disable @typescript-eslint/no-explicit-any */
import { getProductByID } from "@/services/product.service";
import ProductDetailsClient from "./ProductDetailsClient";
import { notFound } from 'next/navigation'

export default async function ProductPage({ params }: any) {
    //must use await to get params.id before fetch, otherwise it will be undefined because its a promise
    const { id } = await params;
    const product = await getProductByID(id);
    if (!product) {
        notFound();
    }
    const discountPct =
        product.comparePrice && product.comparePrice > product.price
            ? Math.round(
                ((product.comparePrice - product.price) /
                    product.comparePrice) *
                100
            )
            : 0;

    return (
        <ProductDetailsClient product={product} discount={discountPct} id={id}/>
    );
}