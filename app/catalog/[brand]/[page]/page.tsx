import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { catalogBrands, findCatalogBrand } from "@/data/catalog";
type Props={params:Promise<{brand:string;page:string}>};
export const generateStaticParams=()=>catalogBrands.flatMap(brand=>brand.pages.map(page=>({brand:brand.slug,page:String(page.number)})));
function findPage(brandSlug:string,pageSlug:string){const brand=findCatalogBrand(brandSlug);return {brand,page:brand?.pages.find(p=>String(p.number)===pageSlug)};}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {brand:slug,page:num}=await params;const {brand,page}=findPage(slug,num);if(!brand||!page)return {};return {title:`${brand.name} ${page.title} - Page ${num} | EVE Toner`,description:`View ${brand.name} 2026 catalog page ${num}: ${page.title}. Check model tables and send your required part codes for quotation.`,alternates:{canonical:`/catalog/${slug}/${num}`}};}
export default async function CatalogPage({params}:Props){const {brand:slug,page:num}=await params;const {brand,page}=findPage(slug,num);if(!brand||!page)notFound();const base=`/catalog/${slug}`;
 return <><Header/><main className="min-h-screen bg-slate-100 py-8"><div className="container-page">
 <Link href={base} className="font-bold text-cyan-700">← {brand.name} · All pages</Link>
 <h1 className="mt-4 text-2xl font-black text-slate-950">{brand.name} · {page.title}</h1>
 <p className="mt-2 text-sm text-slate-600">Page {page.number} of {brand.pages.length}{page.sourcePage ? ` · Original catalog page ${page.sourcePage}` : ''}. Open the full-size image to zoom into model details.</p>
 <nav aria-label="Catalog page navigation" className="my-5 flex flex-wrap items-center gap-3">
 {page.number>1?<Link href={`${base}/${page.number-1}`} className="rounded border bg-white px-4 py-2 font-bold">← Previous</Link>:null}
 <span className="font-bold">{page.number} / {brand.pages.length}</span>
 {page.number<brand.pages.length?<Link href={`${base}/${page.number+1}`} className="rounded border bg-white px-4 py-2 font-bold">Next →</Link>:null}
 <a href={page.image} target="_blank" rel="noopener noreferrer" className="rounded border bg-white px-4 py-2 font-bold text-cyan-700">Open full size ↗</a>
 <a href={page.image} download className="rounded border bg-white px-4 py-2 font-bold">Save this page</a>
 <Link href={`/inquiry?product=${encodeURIComponent(`${brand.name} catalog 2026 page ${page.number} - ${page.title}`)}`} className="rounded bg-cyan-700 px-4 py-2 font-bold text-white">Request a quote</Link>
 </nav>
 <div className="mx-auto max-w-[1000px] border border-slate-200 bg-white shadow-sm"><Image unoptimized priority src={page.image} width={page.width} height={page.height} alt={`${brand.name}: ${page.title}, catalog page ${page.number}`} className="block h-auto w-full"/></div>
 <nav aria-label="Jump to page" className="my-6 flex flex-wrap justify-center gap-2">{brand.pages.map(p=><Link key={p.number} href={`${base}/${p.number}`} aria-current={p.number===page.number?'page':undefined} className={`rounded border px-4 py-2 font-bold ${p.number===page.number?'bg-cyan-700 text-white':'bg-white'}`}>{p.number}</Link>)}</nav>
 <p className="mx-auto max-w-3xl text-center text-sm leading-6 text-slate-600">Catalog specifications are reference information. Confirm the exact model, regional version, part code, packing and current availability before ordering.</p>
 </div></main></>;
}
