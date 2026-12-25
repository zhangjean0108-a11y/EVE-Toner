import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { catalogBrands, findCatalogBrand } from "@/data/catalog";
type Props = { params: Promise<{ brand: string }> };
export const generateStaticParams = () => catalogBrands.map(brand=>({brand:brand.slug}));
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {brand:slug}=await params; const brand=findCatalogBrand(slug); if(!brand)return {};
 return {title:`${brand.name} Product Catalog 2026 | EVE Toner`,description:`Browse ${brand.name} catalog pages individually to view available models, product photos and specification tables.`,alternates:{canonical:`/catalog/${slug}`}};
}
export default async function BrandCatalog({params}:Props){
 const {brand:slug}=await params; const brand=findCatalogBrand(slug);if(!brand)notFound();
 return <><Header/><main className="min-h-screen bg-slate-50 py-10"><div className="container-page">
 <Link href="/catalog" className="font-bold text-cyan-700">← All brands</Link>
 <h1 className="mt-5 text-3xl font-black text-slate-950">{brand.name} Catalog · 2026</h1>
 <p className="mt-3 text-slate-600">Select a page to view the full model table. {brand.pages.length} pages.</p>
 <nav aria-label="Catalog brands" className="mt-6 flex flex-wrap gap-2">{catalogBrands.map(item=><Link key={item.slug} href={`/catalog/${item.slug}`} aria-current={item.slug===slug?"page":undefined} className={`rounded-full border px-4 py-2 text-sm font-bold ${item.slug===slug?'bg-cyan-700 text-white':'bg-white text-slate-700'}`}>{item.name}</Link>)}</nav>
 <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{brand.pages.map(page=><Link key={page.number} href={`/catalog/${slug}/${page.number}`} className="rounded-xl border bg-white p-4 shadow-sm hover:border-cyan-600">
 <Image unoptimized src={page.thumbnail} width={380} height={520} alt={`${brand.name} ${page.title}, page ${page.number}`} className="h-80 w-full object-contain"/>
 <h2 className="mt-4 text-lg font-black">Page {page.number} · {page.title}</h2><p className="mt-2 text-sm text-slate-500">{page.sourcePage ? `Original catalog page ${page.sourcePage}` : 'Company information'}</p><p className="mt-3 font-bold text-cyan-700">Open page →</p>
 </Link>)}</div></div></main></>;
}
