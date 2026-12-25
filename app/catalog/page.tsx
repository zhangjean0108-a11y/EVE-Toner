import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { catalogBrands } from "@/data/catalog";

export const metadata: Metadata = {
  title: "2026 Product Catalog by Brand | EVE Toner",
  description: "Browse the EVE Toner 2026 catalog by brand. View individual toner cartridge, drum and spare parts pages with model and specification tables.",
  alternates: { canonical: "/catalog" }
};

export default function Catalog() {
  return <><Header /><main className="min-h-screen bg-slate-50 pb-16">
    <section className="border-b bg-white py-12"><div className="container-page">
      <p className="text-sm font-bold uppercase tracking-widest text-cyan-700">EVE TONER · 2026</p>
      <h1 className="mt-3 text-4xl font-black text-slate-950">Product Catalog by Brand</h1>
      <p className="mt-4 max-w-2xl leading-7 text-slate-600">Choose a brand, then open a single catalog page to check models, product photos and specifications. Each page can be viewed at full size.</p>
    </div></section>
    <div className="container-page mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {catalogBrands.map(brand=><Link key={brand.slug} href={`/catalog/${brand.slug}`} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:border-cyan-600 hover:shadow-md">
        <div className="h-56 overflow-hidden bg-white p-4"><Image unoptimized src={brand.pages[0].thumbnail} width={380} height={520} alt={`${brand.name} catalog preview`} className="h-full w-full object-contain" /></div>
        <div className="border-t p-5"><h2 className="text-xl font-black text-slate-900">{brand.name}</h2><p className="mt-2 text-sm text-slate-600">{brand.pages.length} individual pages</p><p className="mt-4 font-bold text-cyan-700">Browse pages →</p></div>
      </Link>)}
    </div>
  </main></>;
}
