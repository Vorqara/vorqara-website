import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {ProductDetail} from "@/components/product-detail";
import {productBySlug,products} from "@/lib/products";
export function generateStaticParams(){return products.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const p=productBySlug[slug];return p?{title:`Vorqara ${p.name}`,description:p.summary,alternates:{canonical:`/products/${slug}`}}:{};}
export default async function ProductPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const product=productBySlug[slug];if(!product)notFound();return <ProductDetail product={product}/>;}
