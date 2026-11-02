/* eslint-disable @typescript-eslint/no-explicit-any */
import ProductDetailsClient from "./ProductDetailsClient";
import { notFound } from 'next/navigation'
//import { GET as getProduct } from "@/app/api/products/[id]/route";

export default async function ProductPage({ params }: any) {
    //must use await to get params.id before fetch, otherwise it will be undefined because its a promise
    const { id } = await params;
    const product = await fetch(`${process.env.NEXTAUTH_URL}/api/products/${id}`).then((res) => res.json());

/* 
    const reqUrl = `${process.env.NEXTAUTH_URL || "http://localhost:3000"}/api/products/${id}`;
    const nextReq = new Request(reqUrl);
    const productResponse = await getProduct(nextReq, { params: Promise.resolve({ id }) });
    const product = await productResponse.json(); */
    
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