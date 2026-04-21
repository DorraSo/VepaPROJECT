"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Plus,
  Search,
  Package,
  Trash2,
  Loader2,
  ImageIcon,
} from "lucide-react";

interface Category {
  id: string;
  name: string;
  parentId: string | null;
}

interface Product {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  price: number;
  compareAt: number | null;
  sku: string | null;
  quantity: number;
  categoryId: string | null;
  category: Category | null;
  images: string[];
  status: string;
  tags: string[];
  isActive: boolean;
  createdAt: string;
}

const STATUS_FR: Record<string, { label: string; cls: string }> = {
  ACTIVE: {
    label: "Actif",
    cls: "bg-[#eaf5ee] text-[#008060] ring-1 ring-[#b7ecce]",
  },
  DRAFT: {
    label: "Brouillon",
    cls: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
  },
  ARCHIVED: {
    label: "Archivé",
    cls: "bg-[#f6f6f7] text-[#6d7175] ring-1 ring-[#e4e5e7]",
  },
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter !== "ALL") params.set("status", statusFilter);
      if (search) params.set("search", search);
      const res = await fetch(`/api/products?${params}`);
      const data = await res.json();
      setProducts(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    const t = setTimeout(fetchProducts, 300);
    return () => clearTimeout(t);
  }, [fetchProducts]);

  const handleDelete = async () => {
    if (!productToDelete) return;
    await fetch(`/api/products/${productToDelete.id}`, { method: "DELETE" });
    setDeleteDialogOpen(false);
    setProductToDelete(null);
    fetchProducts();
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-[20px] font-semibold text-[#202223] tracking-tight">
            Produits
          </h1>
          <p className="mt-1 text-[13px] text-[#6d7175]">
            Gérez votre catalogue de produits.
          </p>
        </div>
        <Link href="/admin/products/new">
          <Button className="shrink-0 h-9 gap-1.5 rounded-lg bg-[#008060] px-4 text-[13px] font-medium text-white shadow-sm hover:bg-[#006e52]">
            <Plus className="h-4 w-4" />
            Ajouter un produit
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8c9196]" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher un produit…"
            className="h-9 rounded-lg border-[#c9cccf] pl-9 text-[13px] focus:border-[#008060] focus:ring-[#008060]/20"
          />
        </div>
        <Select value={statusFilter} onValueChange={(v: string | null) => setStatusFilter(v ?? statusFilter)}>
          <SelectTrigger className="h-9 w-[180px] rounded-lg border-[#c9cccf] text-[13px]">
            <span>
              {statusFilter === "ALL"
                ? "Tous les statuts"
                : STATUS_FR[statusFilter]?.label ?? statusFilter}
            </span>
          </SelectTrigger>
          <SelectContent className="rounded-lg">
            <SelectItem value="ALL" className="text-[13px]">Tous les statuts</SelectItem>
            <SelectItem value="ACTIVE" className="text-[13px]">Actif</SelectItem>
            <SelectItem value="DRAFT" className="text-[13px]">Brouillon</SelectItem>
            <SelectItem value="ARCHIVED" className="text-[13px]">Archivé</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-[#e4e5e7] bg-white shadow-sm">
        {loading ? (
          <div className="flex h-48 items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-[#8c9196]" />
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#b4d4fa] bg-[#f0f7ff]">
              <Package className="h-6 w-6 text-[#0070c4]" />
            </div>
            <h3 className="text-[14px] font-semibold text-[#202223]">
              {search || statusFilter !== "ALL"
                ? "Aucun produit trouvé"
                : "Aucun produit pour le moment"}
            </h3>
            <p className="mt-1.5 max-w-xs text-[13px] text-[#6d7175] leading-relaxed">
              {search || statusFilter !== "ALL"
                ? "Essayez de modifier votre recherche ou vos filtres."
                : "Ajoutez votre premier produit pour commencer."}
            </p>
            {!search && statusFilter === "ALL" && (
              <Link href="/admin/products/new" className="mt-5">
                <Button className="h-9 gap-1.5 rounded-lg bg-[#008060] px-4 text-[13px] font-medium text-white hover:bg-[#006e52]">
                  <Plus className="h-3.5 w-3.5" />
                  Ajouter un produit
                </Button>
              </Link>
            )}
          </div>
        ) : (
          <div>
            {/* Table header */}
            <div className="hidden sm:grid grid-cols-[1fr_130px_110px_80px_90px_44px] items-center gap-4 border-b border-[#e4e5e7] bg-[#f6f6f7] px-4 py-2.5">
              {["Produit", "Catégorie", "Prix", "Stock", "Statut", ""].map(
                (h, i) => (
                  <span
                    key={i}
                    className={`text-[11px] font-semibold uppercase tracking-wider text-[#6d7175] ${
                      i === 2 ? "text-right" : i === 3 || i === 4 ? "text-center" : ""
                    }`}
                  >
                    {h}
                  </span>
                )
              )}
            </div>

            {products.map((product) => {
              const s = STATUS_FR[product.status] ?? STATUS_FR.DRAFT;
              return (
                <Link
                  key={product.id}
                  href={`/admin/products/${product.id}`}
                  className="group grid grid-cols-1 sm:grid-cols-[1fr_130px_110px_80px_90px_44px] items-center gap-2 sm:gap-4 border-b border-[#e4e5e7] px-4 py-3 transition-colors hover:bg-[#fafafa] last:border-b-0"
                >
                  {/* Produit */}
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#e4e5e7] bg-[#f6f6f7]">
                      {product.images.length > 0 ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={product.images[0]}
                          alt={product.title}
                          className="h-11 w-11 object-cover"
                        />
                      ) : (
                        <ImageIcon className="h-4 w-4 text-[#8c9196]" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-medium text-[#202223] truncate">
                        {product.title}
                      </p>
                      {product.sku && (
                        <p className="text-[12px] text-[#6d7175]">
                          SKU : {product.sku}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Catégorie */}
                  <div className="hidden sm:block">
                    <span className="text-[13px] text-[#6d7175] truncate block">
                      {product.category?.name ?? "—"}
                    </span>
                  </div>

                  {/* Prix */}
                  <div className="hidden sm:block text-right">
                    <span className="text-[13.5px] font-medium text-[#202223]">
                      {product.price.toFixed(3)} TND
                    </span>
                    {product.compareAt && (
                      <span className="ml-1 text-[12px] text-[#8c9196] line-through">
                        {product.compareAt.toFixed(3)}
                      </span>
                    )}
                  </div>

                  {/* Stock */}
                  <div className="hidden sm:flex justify-center">
                    <span
                      className={`text-[13px] font-semibold ${
                        product.quantity <= 0
                          ? "text-[#d82c0d]"
                          : product.quantity <= 5
                          ? "text-amber-600"
                          : "text-[#202223]"
                      }`}
                    >
                      {product.quantity}
                    </span>
                  </div>

                  {/* Statut */}
                  <div className="hidden sm:flex justify-center">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${s.cls}`}
                    >
                      {s.label}
                    </span>
                  </div>

                  {/* Delete */}
                  <div className="hidden sm:flex justify-end">
                    <button
                      className="flex h-7 w-7 items-center justify-center rounded-md text-[#8c9196] opacity-0 transition-all group-hover:opacity-100 hover:bg-[#fff4f4] hover:text-[#d82c0d]"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setProductToDelete(product);
                        setDeleteDialogOpen(true);
                      }}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Mobile meta */}
                  <div className="flex items-center gap-2 sm:hidden">
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${s.cls}`}>
                      {s.label}
                    </span>
                    <span className="text-[13px] font-medium text-[#202223]">
                      {product.price.toFixed(3)} TND
                    </span>
                    <span className="text-[12px] text-[#6d7175]">
                      Stock : {product.quantity}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Count */}
      {!loading && products.length > 0 && (
        <p className="text-center text-[12px] text-[#6d7175]">
          {products.length} produit{products.length !== 1 ? "s" : ""}
        </p>
      )}

      {/* Delete dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-[400px] rounded-xl p-0 overflow-hidden">
          <DialogHeader className="px-6 pt-6 pb-0">
            <DialogTitle className="text-[16px] font-semibold text-[#202223]">
              Supprimer le produit
            </DialogTitle>
          </DialogHeader>
          <p className="px-6 py-4 text-[13.5px] text-[#6d7175] leading-relaxed">
            Êtes-vous sûr de vouloir supprimer{" "}
            <span className="font-semibold text-[#202223]">
              {productToDelete?.title}
            </span>{" "}
            ? Cette action est irréversible.
          </p>
          <DialogFooter className="flex gap-2 border-t border-[#e4e5e7] bg-[#f6f6f7] px-6 py-4">
            <Button
              variant="outline"
              onClick={() => setDeleteDialogOpen(false)}
              className="h-9 rounded-lg border-[#c9cccf] bg-white text-[13px] font-medium text-[#202223] hover:bg-[#f1f2f4]"
            >
              Annuler
            </Button>
            <Button
              onClick={handleDelete}
              className="h-9 rounded-lg bg-[#d82c0d] px-4 text-[13px] font-medium text-white hover:bg-[#bc2200]"
            >
              Supprimer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
