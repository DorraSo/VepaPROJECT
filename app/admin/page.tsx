import type { Metadata } from "next";
import Link from "next/link";
import { FolderTree, Package, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Tableau de bord | Verapara",
  description: "Gérez vos catégories et produits",
};

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-[20px] font-semibold text-[#202223] tracking-tight">
          Tableau de bord
        </h1>
        <p className="mt-1 text-[13px] text-[#6d7175]">
          Bienvenue. Gérez votre boutique depuis ici.
        </p>
      </div>

      {/* Quick links */}
      <div className="grid gap-4 sm:grid-cols-2">
        {/* Categories card */}
        <Link
          href="/admin/categories"
          className="group relative overflow-hidden rounded-xl border border-[#e4e5e7] bg-white p-6 shadow-sm transition-all duration-150 hover:border-[#b7ecce] hover:shadow-md"
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-[#b7ecce] bg-[#f0faf5]">
                <FolderTree className="h-5 w-5 text-[#008060]" />
              </div>
              <h2 className="text-[14px] font-semibold text-[#202223]">
                Catégories
              </h2>
              <p className="mt-1.5 text-[13px] text-[#6d7175] leading-relaxed">
                Organisez vos produits en catégories et sous-catégories pour une meilleure navigation.
              </p>
            </div>
          </div>
          <div className="mt-5 flex items-center text-[13px] font-medium text-[#008060] transition-colors group-hover:text-[#006e52]">
            Gérer les catégories
            <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </div>
        </Link>

        {/* Products card */}
        <Link
          href="/admin/products"
          className="group relative overflow-hidden rounded-xl border border-[#e4e5e7] bg-white p-6 shadow-sm transition-all duration-150 hover:border-[#b4d4fa] hover:shadow-md"
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-[#b4d4fa] bg-[#f0f7ff]">
                <Package className="h-5 w-5 text-[#0070c4]" />
              </div>
              <h2 className="text-[14px] font-semibold text-[#202223]">
                Produits
              </h2>
              <p className="mt-1.5 text-[13px] text-[#6d7175] leading-relaxed">
                Ajoutez et gérez vos produits avec les prix, le stock et les détails SEO.
              </p>
            </div>
          </div>
          <div className="mt-5 flex items-center text-[13px] font-medium text-[#0070c4] transition-colors group-hover:text-[#005ba1]">
            Gérer les produits
            <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </div>
        </Link>
      </div>
    </div>
  );
}
