"use client";

import { useEffect, useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import {
  Plus,
  FolderTree,
  ChevronDown,
  Pencil,
  Trash2,
  Package,
  Loader2,
  Tag,
} from "lucide-react";

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  parentId: string | null;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
  children?: Category[];
  parent?: Category | null;
  _count?: { products: number };
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [allCategories, setAllCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(null);

  const [formName, setFormName] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formParentId, setFormParentId] = useState<string>("");

  const fetchCategories = useCallback(async () => {
    try {
      const [treeRes, allRes] = await Promise.all([
        fetch("/api/categories"),
        fetch("/api/categories/all"),
      ]);
      const treeData = await treeRes.json();
      const allData = await allRes.json();
      setCategories(treeData);
      setAllCategories(allData);
    } catch (error) {
      console.error("Erreur lors du chargement des catégories:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const openCreateDialog = (parentId?: string) => {
    setEditingCategory(null);
    setFormName("");
    setFormDescription("");
    setFormParentId(parentId || "");
    setDialogOpen(true);
  };

  const openEditDialog = (category: Category) => {
    setEditingCategory(category);
    setFormName(category.name);
    setFormDescription(category.description || "");
    setFormParentId(category.parentId || "");
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!formName.trim()) return;
    setSaving(true);
    try {
      const body = {
        name: formName.trim(),
        description: formDescription.trim() || null,
        parentId: formParentId || null,
      };
      if (editingCategory) {
        await fetch(`/api/categories/${editingCategory.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
      } else {
        await fetch("/api/categories", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
      }
      setDialogOpen(false);
      fetchCategories();
    } catch (error) {
      console.error("Erreur lors de la sauvegarde:", error);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!categoryToDelete) return;
    try {
      await fetch(`/api/categories/${categoryToDelete.id}`, { method: "DELETE" });
      setDeleteDialogOpen(false);
      setCategoryToDelete(null);
      fetchCategories();
    } catch (error) {
      console.error("Erreur lors de la suppression:", error);
    }
  };

  /* ── Category row ─────────────────────────────────────────── */
  const CategoryNode = ({
    category,
    depth = 0,
  }: {
    category: Category;
    depth?: number;
  }) => {
    const [expanded, setExpanded] = useState(true);
    const hasChildren = category.children && category.children.length > 0;

    return (
      <div>
        <div
          className={`group flex items-center gap-3 border-b border-[#e4e5e7] px-4 py-3 transition-colors hover:bg-[#fafafa] ${
            depth > 0 ? "bg-[#fafafa]" : "bg-white"
          }`}
          style={{ paddingLeft: `${16 + depth * 32}px` }}
        >
          {/* Expand/collapse chevron */}
          <button
            onClick={() => setExpanded(!expanded)}
            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded transition-colors ${
              hasChildren
                ? "text-[#8c9196] hover:bg-[#f1f2f4] hover:text-[#202223]"
                : "invisible"
            }`}
          >
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                expanded ? "" : "-rotate-90"
              }`}
            />
          </button>

          {/* Icon */}
          <div
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
              depth === 0
                ? "border-[#b7ecce] bg-[#f0faf5]"
                : "border-[#e4e5e7] bg-[#f6f6f7]"
            }`}
          >
            <FolderTree
              className={`h-3.5 w-3.5 ${
                depth === 0 ? "text-[#008060]" : "text-[#8c9196]"
              }`}
            />
          </div>

          {/* Name + desc */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[13.5px] font-medium text-[#202223] truncate">
                {category.name}
              </span>
              {depth > 0 && (
                <Badge
                  variant="secondary"
                  className="text-[10px] px-1.5 py-0 font-normal bg-[#f1f2f4] text-[#6d7175] border-0"
                >
                  Sous-catégorie
                </Badge>
              )}
            </div>
            {category.description && (
              <p className="mt-0.5 text-[12px] text-[#6d7175] truncate max-w-sm">
                {category.description}
              </p>
            )}
          </div>

          {/* Product count */}
          {category._count !== undefined && (
            <div className="hidden sm:flex items-center gap-1.5 text-[12px] text-[#6d7175] min-w-[60px]">
              <Package className="h-3.5 w-3.5 text-[#8c9196]" />
              <span>{category._count.products} produit{category._count.products !== 1 ? "s" : ""}</span>
            </div>
          )}

          {/* Actions — visible on hover */}
          <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
            {depth === 0 && (
              <button
                onClick={() => openCreateDialog(category.id)}
                title="Ajouter une sous-catégorie"
                className="flex h-7 w-7 items-center justify-center rounded-md text-[#6d7175] transition-colors hover:bg-[#f1f2f4] hover:text-[#202223]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              onClick={() => openEditDialog(category)}
              title="Modifier"
              className="flex h-7 w-7 items-center justify-center rounded-md text-[#6d7175] transition-colors hover:bg-[#f1f2f4] hover:text-[#202223]"
            >
              <Pencil className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => {
                setCategoryToDelete(category);
                setDeleteDialogOpen(true);
              }}
              title="Supprimer"
              className="flex h-7 w-7 items-center justify-center rounded-md text-[#6d7175] transition-colors hover:bg-[#fff4f4] hover:text-[#d82c0d]"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Children */}
        {hasChildren && expanded && (
          <div>
            {category.children!.map((child) => (
              <CategoryNode key={child.id} category={child} depth={depth + 1} />
            ))}
          </div>
        )}
      </div>
    );
  };

  /* ── Loading state ─────────────────────────────────────────── */
  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-[#8c9196]" />
      </div>
    );
  }

  /* ── Page ──────────────────────────────────────────────────── */
  return (
    <div className="space-y-5">
      {/* Page header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-[20px] font-semibold text-[#202223] tracking-tight">
            Catégories
          </h1>
          <p className="mt-1 text-[13px] text-[#6d7175]">
            Organisez vos produits en catégories et sous-catégories.
          </p>
        </div>
        <Button
          onClick={() => openCreateDialog()}
          className="shrink-0 h-9 gap-1.5 rounded-lg bg-[#008060] px-4 text-[13px] font-medium text-white shadow-sm hover:bg-[#006e52] focus-visible:ring-2 focus-visible:ring-[#008060]/40"
        >
          <Plus className="h-4 w-4" />
          Ajouter une catégorie
        </Button>
      </div>

      {/* Table card */}
      <div className="overflow-hidden rounded-xl border border-[#e4e5e7] bg-white shadow-sm">
        {categories.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#b7ecce] bg-[#f0faf5]">
              <Tag className="h-6 w-6 text-[#008060]" />
            </div>
            <h3 className="text-[14px] font-semibold text-[#202223]">
              Aucune catégorie pour le moment
            </h3>
            <p className="mt-1.5 max-w-xs text-[13px] text-[#6d7175] leading-relaxed">
              Créez votre première catégorie pour commencer à organiser vos produits.
            </p>
            <Button
              onClick={() => openCreateDialog()}
              className="mt-5 h-9 gap-1.5 rounded-lg bg-[#008060] px-4 text-[13px] font-medium text-white hover:bg-[#006e52]"
            >
              <Plus className="h-3.5 w-3.5" />
              Ajouter une catégorie
            </Button>
          </div>
        ) : (
          <div>
            {/* Table header */}
            <div className="flex items-center gap-3 border-b border-[#e4e5e7] bg-[#f6f6f7] px-4 py-2.5">
              <div className="w-5" />
              <div className="w-8" />
              <span className="flex-1 text-[11px] font-semibold uppercase tracking-wider text-[#6d7175]">
                Nom
              </span>
              <span className="hidden sm:block w-28 text-[11px] font-semibold uppercase tracking-wider text-[#6d7175]">
                Produits
              </span>
              <div className="w-24" />
            </div>
            {/* Rows */}
            {categories.map((category) => (
              <CategoryNode key={category.id} category={category} />
            ))}
          </div>
        )}
      </div>

      {/* ── Create / Edit Dialog ─────────────────────────────── */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[480px] rounded-xl p-0 overflow-hidden">
          <DialogHeader className="px-6 pt-6 pb-0">
            <DialogTitle className="text-[16px] font-semibold text-[#202223]">
              {editingCategory ? "Modifier la catégorie" : "Ajouter une catégorie"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 px-6 py-5">
            {/* Name */}
            <div className="space-y-1.5">
              <Label htmlFor="cat-name" className="text-[13px] font-medium text-[#202223]">
                Nom <span className="text-[#d82c0d]">*</span>
              </Label>
              <Input
                id="cat-name"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                placeholder="ex. Électronique, Vêtements…"
                className="h-9 rounded-lg border-[#c9cccf] text-[13.5px] focus:border-[#008060] focus:ring-[#008060]/20"
                autoFocus
              />
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <Label htmlFor="cat-description" className="text-[13px] font-medium text-[#202223]">
                Description
              </Label>
              <Textarea
                id="cat-description"
                value={formDescription}
                onChange={(e) => setFormDescription(e.target.value)}
                placeholder="Décrivez ce que cette catégorie contient…"
                rows={3}
                className="resize-none rounded-lg border-[#c9cccf] text-[13.5px] focus:border-[#008060] focus:ring-[#008060]/20"
              />
            </div>

            {/* Parent category */}
            <div className="space-y-1.5">
              <Label htmlFor="cat-parent" className="text-[13px] font-medium text-[#202223]">
                Catégorie parente
              </Label>
              <Select
                value={formParentId}
                onValueChange={(value: string | null) =>
                  setFormParentId(!value || value === "none" ? "" : value)
                }
              >
                <SelectTrigger
                  id="cat-parent"
                  className="h-9 rounded-lg border-[#c9cccf] text-[13.5px] focus:border-[#008060] focus:ring-[#008060]/20"
                >
                  <span className="truncate">
                    {formParentId
                      ? (allCategories.find((c) => c.id === formParentId)?.name ?? formParentId)
                      : <span className="text-[#8c9196]">Aucune (catégorie principale)</span>}
                  </span>
                </SelectTrigger>
                <SelectContent className="rounded-lg">
                  <SelectItem value="none" className="text-[13px]">
                    Aucune (catégorie principale)
                  </SelectItem>
                  {allCategories
                    .filter((c) => !c.parentId && c.id !== editingCategory?.id)
                    .map((c) => (
                      <SelectItem key={c.id} value={c.id} className="text-[13px]">
                        {c.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
              <p className="text-[12px] text-[#6d7175]">
                Les sous-catégories ne peuvent avoir qu&apos;un seul niveau de profondeur.
              </p>
            </div>
          </div>

          <DialogFooter className="flex gap-2 border-t border-[#e4e5e7] bg-[#f6f6f7] px-6 py-4">
            <Button
              variant="outline"
              onClick={() => setDialogOpen(false)}
              className="h-9 rounded-lg border-[#c9cccf] bg-white text-[13px] font-medium text-[#202223] hover:bg-[#f1f2f4]"
            >
              Annuler
            </Button>
            <Button
              onClick={handleSave}
              disabled={!formName.trim() || saving}
              className="h-9 gap-1.5 rounded-lg bg-[#008060] px-4 text-[13px] font-medium text-white hover:bg-[#006e52] disabled:opacity-60"
            >
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {editingCategory ? "Enregistrer" : "Créer la catégorie"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ── Delete confirmation ──────────────────────────────── */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-[400px] rounded-xl p-0 overflow-hidden">
          <DialogHeader className="px-6 pt-6 pb-0">
            <DialogTitle className="text-[16px] font-semibold text-[#202223]">
              Supprimer la catégorie
            </DialogTitle>
          </DialogHeader>
          <p className="px-6 py-4 text-[13.5px] text-[#6d7175] leading-relaxed">
            Êtes-vous sûr de vouloir supprimer{" "}
            <span className="font-semibold text-[#202223]">
              {categoryToDelete?.name}
            </span>{" "}
            ? Cette action est irréversible. Les produits associés seront désassignés.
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
