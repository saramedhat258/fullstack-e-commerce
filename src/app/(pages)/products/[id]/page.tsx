/* eslint-disable @typescript-eslint/no-explicit-any */
import { getProductByID } from "@/services/product.service";
import ProductDetailsClient from "./ProductDetailsClient";
import { notFound } from 'next/navigation'
import { serializeProduct } from "@/lib/utils";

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
    const serializedProduct = serializeProduct(product);
     //const serializedProduct = JSON.parse(JSON.stringify(product));

    return (
        <ProductDetailsClient product={serializedProduct} discount={discountPct} id={id}/>
    );
}