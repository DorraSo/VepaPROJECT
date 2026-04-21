"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import {
  ArrowLeft,
  Loader2,
  Save,
  X,
  Upload,
  Globe,
  ChevronDown,
  ToggleLeft,
  ToggleRight,
  Info,
  Pencil,
  Plus,
} from "lucide-react";

/* ─────────────────────────────────────────────────────────────
   Types
───────────────────────────────────────────────────────────── */
interface Category {
  id: string;
  name: string;
  parentId: string | null;
}

/* ─────────────────────────────────────────────────────────────
   Helpers
───────────────────────────────────────────────────────────── */
const STATUS_FR: Record<string, { label: string; dot: string }> = {
  DRAFT: { label: "Brouillon", dot: "bg-amber-400" },
  ACTIVE: { label: "Actif", dot: "bg-[#008060]" },
  ARCHIVED: { label: "Archivé", dot: "bg-[#8c9196]" },
};

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex items-center gap-2 group"
    >
      {label && (
        <span className="text-[13px] text-[#202223]">{label}</span>
      )}
      <span
        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
          checked ? "bg-[#008060]" : "bg-[#c9cccf]"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-4" : "translate-x-0.5"
          }`}
        />
      </span>
    </button>
  );
}

function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl border border-[#e4e5e7] bg-white shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

function CardBody({ children }: { children: React.ReactNode }) {
  return <div className="p-5 space-y-4">{children}</div>;
}

function CardSection({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      {title && (
        <h2 className="px-5 pt-5 pb-0 text-[13.5px] font-semibold text-[#202223]">
          {title}
        </h2>
      )}
      <div className="p-5 space-y-4">{children}</div>
    </div>
  );
}

function FieldLabel({
  htmlFor,
  children,
  hint,
  required,
}: {
  htmlFor?: string;
  children: React.ReactNode;
  hint?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={htmlFor}
        className="block text-[13px] font-medium text-[#202223]"
      >
        {children}
        {required && <span className="ml-0.5 text-[#d82c0d]">*</span>}
      </label>
      {hint && <p className="text-[12px] text-[#6d7175]">{hint}</p>}
    </div>
  );
}

function ShopifyInput({
  id,
  value,
  onChange,
  placeholder,
  type = "text",
  prefix,
  suffix,
  step,
  min,
  className = "",
  autoFocus,
}: {
  id?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  prefix?: string;
  suffix?: string;
  step?: string;
  min?: string;
  className?: string;
  autoFocus?: boolean;
}) {
  return (
    <div className={`relative flex items-center ${className}`}>
      {prefix && (
        <span className="absolute left-3 text-[13px] text-[#6d7175] select-none">
          {prefix}
        </span>
      )}
      <input
        id={id}
        type={type}
        step={step}
        min={min}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        className={`w-full rounded-lg border border-[#c9cccf] bg-white text-[13.5px] text-[#202223] placeholder:text-[#8c9196] focus:border-[#008060] focus:outline-none focus:ring-2 focus:ring-[#008060]/20 h-9 px-3 ${
          prefix ? "pl-10" : ""
        } ${suffix ? "pr-16" : ""}`}
      />
      {suffix && (
        <span className="absolute right-3 text-[13px] text-[#6d7175] select-none">
          {suffix}
        </span>
      )}
    </div>
  );
}

/* Tabs component */
function Tabs({
  tabs,
  active,
  onChange,
}: {
  tabs: string[];
  active: string;
  onChange: (t: string) => void;
}) {
  return (
    <div className="flex border-b border-[#e4e5e7]">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => onChange(tab)}
          className={`px-4 py-2.5 text-[13px] font-medium transition-colors border-b-2 -mb-px ${
            active === tab
              ? "border-[#008060] text-[#008060]"
              : "border-transparent text-[#6d7175] hover:text-[#202223]"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   Main Page
═══════════════════════════════════════════════════════════ */
export default function ProductFormPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const [productId, setProductId] = useState("");
  const [isNew, setIsNew] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);

  /* ── Core fields */
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const descRef = useRef<HTMLDivElement>(null);

  /* ── Media */
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [imageInput, setImageInput] = useState("");

  /* ── Category + price */
  const [categoryId, setCategoryId] = useState("");
  const [price, setPrice] = useState("0.000");
  const [compareAt, setCompareAt] = useState("");
  const [costPerItem, setCostPerItem] = useState("");
  const [priceTab, setPriceTab] = useState("Prix avant réduction");

  /* ── Stock */
  const [trackQuantity, setTrackQuantity] = useState(true);
  const [quantity, setQuantity] = useState("0");
  const [sku, setSku] = useState("");
  const [barcode, setBarcode] = useState("");
  const [continueSellingWhenOutOfStock, setContinueSellingWhenOutOfStock] =
    useState(false);
  const [stockTab, setStockTab] = useState("Quantité");

  /* ── Shipping */
  const [physicalProduct, setPhysicalProduct] = useState(true);
  const [weight, setWeight] = useState("0.0");
  const [weightUnit, setWeightUnit] = useState("kg");

  /* ── Organisation */
  const [status, setStatus] = useState("DRAFT");
  const [vendor, setVendor] = useState("");
  const [productType, setProductType] = useState("");
  const [collections, setCollections] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [themeTemplate, setThemeTemplate] = useState("product");

  /* ── SEO */
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDescription, setSeoDescription] = useState("");
  const [seoOpen, setSeoOpen] = useState(false);

  /* ─── Fetch helpers ────────────────────────── */
  const fetchCategories = useCallback(async () => {
    const res = await fetch("/api/categories/all");
    const data = await res.json();
    setCategories(data);
  }, []);

  useEffect(() => {
    params.then(async (p) => {
      const id = p.id;
      setProductId(id);
      if (id === "new") {
        setIsNew(true);
        setLoading(false);
        fetchCategories();
        return;
      }
      try {
        const [res] = await Promise.all([
          fetch(`/api/products/${id}`),
          fetchCategories(),
        ]);
        const product = await res.json();
        if (product.error) { router.push("/admin/products"); return; }

        setTitle(product.title ?? "");
        setDescription(product.description ?? "");
        setPrice(String(product.price ?? 0));
        setCompareAt(product.compareAt ? String(product.compareAt) : "");
        setCostPerItem(product.costPerItem ? String(product.costPerItem) : "");
        setSku(product.sku ?? "");
        setBarcode(product.barcode ?? "");
        setQuantity(String(product.quantity ?? 0));
        setTrackQuantity(product.trackQuantity ?? true);
        setContinueSellingWhenOutOfStock(product.continueSellingWhenOutOfStock ?? false);
        setCategoryId(product.categoryId ?? "");
        setStatus(product.status ?? "DRAFT");
        setTagsInput((product.tags ?? []).join(", "));
        setCollections((product.collections ?? []).join(", "));
        setVendor(product.vendor ?? "");
        setProductType(product.productType ?? "");
        setWeight(product.weight ? String(product.weight) : "0.0");
        setWeightUnit(product.weightUnit ?? "kg");
        setPhysicalProduct(product.physicalProduct ?? true);
        setThemeTemplate(product.themeTemplate ?? "product");
        setSeoTitle(product.seoTitle ?? "");
        setSeoDescription(product.seoDescription ?? "");
        setImageUrls(product.images ?? []);
        if (descRef.current) descRef.current.innerHTML = product.description ?? "";
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    });
  }, [params, fetchCategories, router]);

  /* ─── Description rich editor ──────────────── */
  const execFormat = (cmd: string, value?: string) => {
    document.execCommand(cmd, false, value);
    if (descRef.current) setDescription(descRef.current.innerHTML);
  };

  /* ─── Image helpers ─────────────────────────── */
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFilesSelected = (files: FileList | null) => {
    if (!files) return;
    const urls = Array.from(files)
      .filter((f) => f.type.startsWith("image/"))
      .map((f) => URL.createObjectURL(f));
    setImageUrls((prev) => [...prev, ...urls]);
  };

  const addImage = () => {
    const url = imageInput.trim();
    if (url && !imageUrls.includes(url)) {
      setImageUrls((prev) => [...prev, url]);
    }
    setImageInput("");
  };
  const removeImage = (idx: number) =>
    setImageUrls((prev) => prev.filter((_, i) => i !== idx));

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    handleFilesSelected(e.dataTransfer.files);
  };

  /* ─── Save ──────────────────────────────────── */
  const handleSave = async () => {
    if (!title.trim()) return;
    setSaving(true);
    const descContent = descRef.current?.innerHTML ?? description;
    const tags = tagsInput.split(",").map((t) => t.trim()).filter(Boolean);
    const collectionsArr = collections.split(",").map((c) => c.trim()).filter(Boolean);

    const body = {
      title: title.trim(),
      description: descContent || null,
      price: parseFloat(price) || 0,
      compareAt: compareAt ? parseFloat(compareAt) : null,
      costPerItem: costPerItem ? parseFloat(costPerItem) : null,
      sku: sku.trim() || null,
      barcode: barcode.trim() || null,
      quantity: parseInt(quantity) || 0,
      trackQuantity,
      continueSellingWhenOutOfStock,
      categoryId: categoryId || null,
      images: imageUrls,
      status,
      tags,
      collections: collectionsArr,
      vendor: vendor.trim() || null,
      productType: productType.trim() || null,
      weight: weight ? parseFloat(weight) : null,
      weightUnit,
      physicalProduct,
      themeTemplate,
      seoTitle: seoTitle.trim() || null,
      seoDescription: seoDescription.trim() || null,
    };

    try {
      if (isNew) {
        const res = await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        const product = await res.json();
        router.push(`/admin/products/${product.id}`);
      } else {
        await fetch(`/api/products/${productId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-[#8c9196]" />
      </div>
    );
  }

  const parentCategories = categories.filter((c) => !c.parentId);
  const seoPreviewTitle = seoTitle || title || "Titre du produit";
  const seoPreviewDesc =
    seoDescription ||
    (descRef.current?.textContent ?? description)?.slice(0, 160) ||
    "Description de votre produit pour les moteurs de recherche.";

  /* ════════════════════════════════════════════
     Render
  ════════════════════════════════════════════ */
  return (
    <div className="space-y-4 pb-20">
      {/* ── breadcrumb + header ── */}
      <div className="flex items-center gap-1.5 text-[13px] text-[#6d7175]">
        <Link
          href="/admin/products"
          className="flex items-center gap-1 hover:text-[#202223]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Produits
        </Link>
        <span>/</span>
        <span className="text-[#202223] font-medium">
          {isNew ? "Ajouter un produit" : title || "Modifier"}
        </span>
      </div>

      <div className="flex items-center justify-between gap-4">
        <h1 className="text-[20px] font-semibold text-[#202223]">
          {isNew ? "Ajouter un produit" : title || "Modifier le produit"}
        </h1>
        <button
          onClick={handleSave}
          disabled={!title.trim() || saving}
          className="flex h-9 items-center gap-1.5 rounded-lg bg-[#008060] px-4 text-[13px] font-medium text-white shadow-sm transition-colors hover:bg-[#006e52] disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          Enregistrer
        </button>
      </div>

      {/* ── two column grid ── */}
      <div className="grid gap-4 lg:grid-cols-[1fr_288px]">

        {/* ══════════════ LEFT ══════════════ */}
        <div className="space-y-4">

          {/* 1. Titre + Description */}
          <Card>
            <CardBody>
              {/* Titre */}
              <div>
                <FieldLabel htmlFor="p-title">Titre</FieldLabel>
                <ShopifyInput
                  id="p-title"
                  value={title}
                  onChange={setTitle}
                  placeholder="T-shirt à manches courtes"
                  autoFocus
                />
              </div>

              {/* Description — rich text */}
              <div>
                <FieldLabel htmlFor="p-desc">Description</FieldLabel>
                {/* Toolbar */}
                <div className="flex flex-wrap items-center gap-px rounded-t-lg border border-b-0 border-[#c9cccf] bg-[#f6f6f7] px-2 py-1.5">
                  {/* Paragraph dropdown stub */}
                  <button
                    type="button"
                    className="flex items-center gap-1 rounded px-2 py-1 text-[12px] text-[#202223] hover:bg-[#e4e5e7]"
                    onClick={() => execFormat("formatBlock", "p")}
                  >
                    Paragraphe <ChevronDown className="h-3 w-3" />
                  </button>
                  <div className="mx-1 h-4 w-px bg-[#dde0e4]" />
                  {(
                    [
                      { cmd: "bold", label: "B", cls: "font-bold" },
                      { cmd: "italic", label: "I", cls: "italic" },
                      { cmd: "underline", label: "U", cls: "underline" },
                    ] as const
                  ).map(({ cmd, label, cls }) => (
                    <button
                      key={cmd}
                      type="button"
                      onMouseDown={(e) => { e.preventDefault(); execFormat(cmd); }}
                      className={`${cls} flex h-7 w-7 items-center justify-center rounded text-[13px] text-[#202223] hover:bg-[#e4e5e7]`}
                    >
                      {label}
                    </button>
                  ))}
                  <div className="mx-1 h-4 w-px bg-[#dde0e4]" />
                  {/* List buttons */}
                  <button
                    type="button"
                    onMouseDown={(e) => { e.preventDefault(); execFormat("insertUnorderedList"); }}
                    className="flex h-7 w-7 items-center justify-center rounded text-[13px] text-[#202223] hover:bg-[#e4e5e7]"
                    title="Liste à puces"
                  >
                    ≡
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => { e.preventDefault(); execFormat("insertOrderedList"); }}
                    className="flex h-7 w-7 items-center justify-center rounded text-[13px] text-[#202223] hover:bg-[#e4e5e7]"
                    title="Liste numérotée"
                  >
                    1≡
                  </button>
                  <div className="mx-1 h-4 w-px bg-[#dde0e4]" />
                  <button
                    type="button"
                    onMouseDown={(e) => { e.preventDefault(); execFormat("removeFormat"); }}
                    className="flex h-7 items-center justify-center rounded px-1.5 text-[11px] text-[#6d7175] hover:bg-[#e4e5e7]"
                    title="Effacer la mise en forme"
                  >
                    ✕A
                  </button>
                </div>
                <div
                  ref={descRef}
                  contentEditable
                  suppressContentEditableWarning
                  onInput={() => {
                    if (descRef.current) setDescription(descRef.current.innerHTML);
                  }}
                  className="min-h-[160px] rounded-b-lg border border-[#c9cccf] bg-white p-3 text-[13.5px] text-[#202223] focus:border-[#008060] focus:outline-none focus:ring-2 focus:ring-[#008060]/20 empty:before:text-[#8c9196] empty:before:content-[attr(data-placeholder)]"
                  data-placeholder="Décrivez votre produit…"
                />
              </div>
            </CardBody>
          </Card>

          {/* 2. Supports multimédias */}
          <Card>
            <CardBody>
              <h2 className="text-[13.5px] font-semibold text-[#202223]">
                Supports multimédias
              </h2>

              {/* Hidden file input */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*"
                multiple
                className="hidden"
                onChange={(e) => handleFilesSelected(e.target.files)}
              />

              {/* Drop zone */}
              <div
                className="cursor-pointer rounded-lg border-2 border-dashed border-[#c9cccf] bg-[#fafafa] p-6 transition-colors hover:border-[#008060] hover:bg-[#f0faf5]"
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
              >
                {imageUrls.length > 0 ? (
                  <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {imageUrls.map((url, i) => (
                        <div
                          key={i}
                          className="group relative aspect-square overflow-hidden rounded-lg border border-[#e4e5e7] bg-[#f6f6f7]"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={url}
                            alt=""
                            className="h-full w-full object-cover"
                            onError={(e) =>
                              ((e.target as HTMLImageElement).style.opacity = "0.2")
                            }
                          />
                          <button
                            onClick={(e) => { e.stopPropagation(); removeImage(i); }}
                            className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity group-hover:opacity-100"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                      {/* Add more slot */}
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
                        className="flex aspect-square items-center justify-center rounded-lg border-2 border-dashed border-[#c9cccf] bg-white text-[#8c9196] hover:border-[#008060] hover:text-[#008060] transition-colors"
                      >
                        <Plus className="h-6 w-6" />
                      </button>
                    </div>
                    <p className="text-center text-[12px] text-[#6d7175]">
                      Cliquez ou glissez pour ajouter d&apos;autres images
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center text-center py-4">
                    <Upload className="mb-2 h-8 w-8 text-[#8c9196]" />
                    <p className="text-[13px] font-medium text-[#202223]">
                      <span className="text-[#008060] underline">Importer</span>
                      {" "}&nbsp;ou&nbsp;{" "}
                      <span
                        onClick={(e) => { e.stopPropagation(); }}
                        className="text-[#202223]"
                      >
                        sélectionner un fichier existant
                      </span>
                    </p>
                    <p className="mt-1 text-[12px] text-[#6d7175]">
                      Accepte les images, les vidéos ou les modèles 3D
                    </p>
                  </div>
                )}
              </div>

              {/* URL input */}
              <div className="flex gap-2">
                <Input
                  value={imageInput}
                  onChange={(e) => setImageInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addImage()}
                  placeholder="Coller une URL d'image…"
                  className="h-9 flex-1 rounded-lg border-[#c9cccf] text-[13px] focus:border-[#008060] focus:ring-[#008060]/20"
                />
                <button
                  onClick={addImage}
                  className="flex h-9 items-center gap-1 rounded-lg border border-[#c9cccf] bg-white px-3 text-[13px] text-[#202223] hover:bg-[#f6f6f7]"
                >
                  <Plus className="h-3.5 w-3.5" /> Ajouter
                </button>
              </div>
            </CardBody>
          </Card>

          {/* 3. Catégorie */}
          <Card>
            <CardBody>
              <h2 className="text-[13.5px] font-semibold text-[#202223]">
                Catégorie
              </h2>
              <Select
                value={categoryId}
                onValueChange={(v: string | null) => setCategoryId(!v || v === "none" ? "" : v)}
              >
                <SelectTrigger className="h-9 rounded-lg border-[#c9cccf] text-[13px]">
                  <span className="truncate">
                    {categoryId
                      ? categories.find((c) => c.id === categoryId)?.name
                      : <span className="text-[#8c9196]">Choisir une catégorie de produits</span>}
                  </span>
                </SelectTrigger>
                <SelectContent className="rounded-lg">
                  <SelectItem value="none" className="text-[13px]">
                    Aucune catégorie
                  </SelectItem>
                  {parentCategories.map((parent) => {
                    const children = categories.filter(
                      (c) => c.parentId === parent.id
                    );
                    return (
                      <div key={parent.id}>
                        <SelectItem value={parent.id} className="text-[13px] font-medium">
                          {parent.name}
                        </SelectItem>
                        {children.map((child) => (
                          <SelectItem
                            key={child.id}
                            value={child.id}
                            className="text-[13px] pl-6 text-[#6d7175]"
                          >
                            └ {child.name}
                          </SelectItem>
                        ))}
                      </div>
                    );
                  })}
                </SelectContent>
              </Select>
              <p className="text-[12px] text-[#6d7175]">
                Détermine les taux de taxation et ajoute des champs méta pour améliorer la recherche, les filtres et les ventes intercanaux.
              </p>
            </CardBody>
          </Card>

          {/* 4. Prix */}
          <Card>
            <CardSection title="Prix">
              <Tabs
                tabs={["Prix avant réduction", "Prix unitaire", "Coût par article"]}
                active={priceTab}
                onChange={setPriceTab}
              />
              <div className="pt-1">
                {priceTab === "Prix avant réduction" && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <FieldLabel htmlFor="p-price">Prix</FieldLabel>
                      <ShopifyInput
                        id="p-price"
                        type="number"
                        step="0.001"
                        min="0"
                        value={price}
                        onChange={setPrice}
                        suffix="TND"
                        placeholder="0.000"
                      />
                    </div>
                    <div>
                      <FieldLabel
                        htmlFor="p-compare"
                        hint="Pour afficher un prix barré."
                      >
                        Prix avant réduction
                      </FieldLabel>
                      <ShopifyInput
                        id="p-compare"
                        type="number"
                        step="0.001"
                        min="0"
                        value={compareAt}
                        onChange={setCompareAt}
                        suffix="TND"
                        placeholder="0.000"
                      />
                    </div>
                  </div>
                )}
                {priceTab === "Prix unitaire" && (
                  <p className="text-[13px] text-[#6d7175] py-2">
                    Le prix unitaire s&apos;affiche lorsque vous vendez par unité de mesure (ex. par litre ou par kg).
                  </p>
                )}
                {priceTab === "Coût par article" && (
                  <div className="max-w-[220px]">
                    <FieldLabel
                      htmlFor="p-cost"
                      hint="Les clients ne voient pas ce montant."
                    >
                      Coût par article
                    </FieldLabel>
                    <ShopifyInput
                      id="p-cost"
                      type="number"
                      step="0.001"
                      min="0"
                      value={costPerItem}
                      onChange={setCostPerItem}
                      suffix="TND"
                      placeholder="0.000"
                    />
                  </div>
                )}
              </div>

              {/* Taxe toggle */}
              <div className="flex items-center justify-between rounded-lg border border-[#e4e5e7] px-4 py-3">
                <div>
                  <p className="text-[13px] font-medium text-[#202223]">Facturer la taxe</p>
                  <p className="text-[12px] text-[#6d7175]">
                    La TVA sera calculée automatiquement sur ce produit.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[12px] text-[#6d7175]">Oui</span>
                </div>
              </div>
            </CardSection>
          </Card>

          {/* 5. Stock */}
          <Card>
            <div className="flex items-center justify-between border-b border-[#f1f2f4] px-5 py-4">
              <h2 className="text-[13.5px] font-semibold text-[#202223]">Stock</h2>
              <Toggle
                checked={trackQuantity}
                onChange={setTrackQuantity}
                label="Stock suivi"
              />
            </div>

            {trackQuantity && (
              <>
                <div className="px-5">
                  <Tabs
                    tabs={["Quantité"]}
                    active={stockTab}
                    onChange={setStockTab}
                  />
                </div>
                <div className="p-5 space-y-3">
                  <div className="overflow-hidden rounded-lg border border-[#e4e5e7]">
                    <div className="grid grid-cols-[1fr_100px] border-b border-[#e4e5e7] bg-[#f6f6f7] px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-[#6d7175]">
                      <span>Emplacement de la boutique</span>
                      <span className="text-right">Quantité</span>
                    </div>
                    <div className="grid grid-cols-[1fr_100px] items-center px-4 py-3">
                      <span className="text-[13px] text-[#202223]">
                        Emplacement de la boutique
                      </span>
                      <input
                        type="number"
                        min="0"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        className="w-full rounded-lg border border-[#c9cccf] px-3 py-1.5 text-right text-[13px] focus:border-[#008060] focus:outline-none focus:ring-2 focus:ring-[#008060]/20"
                      />
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* SKU / Barcode / ContinueSelling */}
            <div className="border-t border-[#f1f2f4]">
              <div className="flex overflow-hidden rounded-none border-b border-[#e4e5e7]">
                {["SKU", "Code-barres", "Vendre en cas de rupture de stock"].map(
                  (tab, i) => (
                    <div
                      key={tab}
                      className={`flex-1 px-4 py-3 ${
                        i < 2 ? "border-r border-[#e4e5e7]" : ""
                      }`}
                    >
                      <p className="mb-1.5 text-[11px] font-semibold text-[#6d7175]">
                        {tab}
                      </p>
                      {tab === "SKU" && (
                        <input
                          value={sku}
                          onChange={(e) => setSku(e.target.value)}
                          placeholder="SKU-001"
                          className="w-full rounded-lg border border-[#c9cccf] px-3 py-1.5 text-[13px] focus:border-[#008060] focus:outline-none focus:ring-2 focus:ring-[#008060]/20"
                        />
                      )}
                      {tab === "Code-barres" && (
                        <input
                          value={barcode}
                          onChange={(e) => setBarcode(e.target.value)}
                          placeholder="6191234567890"
                          className="w-full rounded-lg border border-[#c9cccf] px-3 py-1.5 text-[13px] focus:border-[#008060] focus:outline-none focus:ring-2 focus:ring-[#008060]/20"
                        />
                      )}
                      {tab === "Vendre en cas de rupture de stock" && (
                        <div className="flex items-center gap-2 pt-1">
                          <Toggle
                            checked={continueSellingWhenOutOfStock}
                            onChange={setContinueSellingWhenOutOfStock}
                          />
                          <span className="text-[12px] text-[#6d7175]">
                            {continueSellingWhenOutOfStock ? "Activé" : "Désactivé"}
                          </span>
                        </div>
                      )}
                    </div>
                  )
                )}
              </div>
            </div>
          </Card>

          {/* 6. Expédition */}
          <Card>
            <div className="flex items-center justify-between border-b border-[#f1f2f4] px-5 py-4">
              <h2 className="text-[13.5px] font-semibold text-[#202223]">
                Expédition
              </h2>
              <Toggle
                checked={physicalProduct}
                onChange={setPhysicalProduct}
                label="Produit physique"
              />
            </div>
            {physicalProduct && (
              <CardBody>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <FieldLabel hint="Utilisé pour calculer les frais de livraison.">
                      <span className="flex items-center gap-1">
                        Emballage <Info className="h-3.5 w-3.5 text-[#8c9196]" />
                      </span>
                    </FieldLabel>
                    <Select defaultValue="default">
                      <SelectTrigger className="h-9 rounded-lg border-[#c9cccf] text-[13px]">
                        <span>Par défaut de la boutique • Boîte d&apos;échantillons</span>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="default">Par défaut de la boutique</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <FieldLabel>Poids du produit</FieldLabel>
                    <div className="flex gap-2">
                      <ShopifyInput
                        type="number"
                        step="0.01"
                        min="0"
                        value={weight}
                        onChange={setWeight}
                        placeholder="0,0"
                        className="flex-1"
                      />
                      <Select value={weightUnit} onValueChange={(v: string | null) => setWeightUnit(v ?? weightUnit)}>
                        <SelectTrigger className="h-9 w-20 rounded-lg border-[#c9cccf] text-[13px]">
                          <span>{weightUnit}</span>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="kg">kg</SelectItem>
                          <SelectItem value="g">g</SelectItem>
                          <SelectItem value="lb">lb</SelectItem>
                          <SelectItem value="oz">oz</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <FieldLabel>Pays d&apos;origine</FieldLabel>
                    <Select defaultValue="">
                      <SelectTrigger className="h-9 rounded-lg border-[#c9cccf] text-[13px]">
                        <span className="text-[#8c9196]">Pays d&apos;origine</span>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="TN">Tunisie</SelectItem>
                        <SelectItem value="FR">France</SelectItem>
                        <SelectItem value="CN">Chine</SelectItem>
                        <SelectItem value="TR">Turquie</SelectItem>
                        <SelectItem value="IT">Italie</SelectItem>
                        <SelectItem value="DE">Allemagne</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <FieldLabel hint="Code international de classification douanière.">
                      Code SH
                    </FieldLabel>
                    <ShopifyInput
                      value=""
                      onChange={() => {}}
                      placeholder="ex. 6109.10"
                    />
                  </div>
                </div>
              </CardBody>
            )}
          </Card>

          {/* 7. Variantes */}
          <Card>
            <CardBody>
              <h2 className="text-[13.5px] font-semibold text-[#202223]">
                Variantes
              </h2>
              <button
                type="button"
                className="flex items-center gap-2 rounded-lg border border-[#c9cccf] px-4 py-2.5 text-[13px] font-medium text-[#202223] hover:bg-[#f1f2f4] transition-colors"
              >
                <Plus className="h-4 w-4" />
                Ajouter des options comme la taille ou la couleur
              </button>
            </CardBody>
          </Card>

          {/* 8. SEO (aperçu) */}
          <Card>
            <button
              type="button"
              onClick={() => setSeoOpen((o) => !o)}
              className="flex w-full items-center justify-between px-5 py-4 text-left"
            >
              <div>
                <p className="text-[13.5px] font-semibold text-[#202223]">
                  Aperçu sur les moteurs de recherche
                </p>
                <p className="text-[12px] text-[#6d7175]">
                  Ajoutez un titre et une description pour améliorer votre référencement.
                </p>
              </div>
              <Pencil className="h-4 w-4 shrink-0 text-[#6d7175]" />
            </button>

            {seoOpen && (
              <div className="border-t border-[#f1f2f4] p-5 space-y-4">
                {/* Google preview */}
                <div className="rounded-lg border border-[#e4e5e7] bg-[#fafafa] p-4">
                  <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#8c9196]">
                    <Globe className="h-3.5 w-3.5" />
                    Aperçu dans Google
                  </p>
                  <p className="text-[18px] font-medium text-[#1a0dab] leading-snug">
                    {seoPreviewTitle}
                  </p>
                  <p className="text-[13px] text-[#006621]">
                    votre-boutique.com/produits/…
                  </p>
                  <p className="mt-1 text-[13px] text-[#545454] line-clamp-2 leading-relaxed">
                    {seoPreviewDesc}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <FieldLabel htmlFor="p-seo-title">
                    Titre SEO{" "}
                    <span className="font-normal text-[#6d7175]">
                      ({seoTitle.length}/70)
                    </span>
                  </FieldLabel>
                  <ShopifyInput
                    id="p-seo-title"
                    value={seoTitle}
                    onChange={setSeoTitle}
                    placeholder={title || "Titre pour les moteurs de recherche"}
                  />
                </div>

                <div className="space-y-1.5">
                  <FieldLabel htmlFor="p-seo-desc">
                    Description SEO{" "}
                    <span className="font-normal text-[#6d7175]">
                      ({seoDescription.length}/160)
                    </span>
                  </FieldLabel>
                  <textarea
                    id="p-seo-desc"
                    value={seoDescription}
                    onChange={(e) => setSeoDescription(e.target.value)}
                    maxLength={160}
                    rows={3}
                    placeholder="Description pour les moteurs de recherche…"
                    className="w-full rounded-lg border border-[#c9cccf] px-3 py-2 text-[13px] text-[#202223] resize-none focus:border-[#008060] focus:outline-none focus:ring-2 focus:ring-[#008060]/20"
                  />
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* ══════════════ RIGHT ══════════════ */}
        <div className="space-y-4">

          {/* Statut */}
          <Card>
            <CardBody>
              <FieldLabel htmlFor="p-status">Statut</FieldLabel>
              <Select value={status} onValueChange={(v: string | null) => setStatus(v ?? status)}>
                <SelectTrigger
                  id="p-status"
                  className="h-9 rounded-lg border-[#c9cccf] text-[13px]"
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${STATUS_FR[status]?.dot}`}
                    />
                    {STATUS_FR[status]?.label}
                  </span>
                </SelectTrigger>
                <SelectContent className="rounded-lg">
                  {Object.entries(STATUS_FR).map(([val, { label, dot }]) => (
                    <SelectItem key={val} value={val} className="text-[13px]">
                      <span className="flex items-center gap-2">
                        <span className={`h-2 w-2 rounded-full ${dot}`} />
                        {label}
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardBody>
          </Card>

          {/* Publication */}
          <Card>
            <CardSection title="Publication">
              {["Boutique en ligne", "Point de vente", "packéIn", "Shop"].map(
                (channel) => (
                  <label
                    key={channel}
                    className="flex cursor-pointer items-center gap-3"
                  >
                    <input
                      type="checkbox"
                      defaultChecked={channel === "Boutique en ligne"}
                      className="h-4 w-4 rounded border-[#c9cccf] accent-[#008060]"
                    />
                    <span className="text-[13px] text-[#202223]">{channel}</span>
                  </label>
                )
              )}
            </CardSection>
          </Card>

          {/* Catalogues par région */}
          <Card>
            <CardSection title="Catalogues par région">
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center rounded-full border border-[#e4e5e7] bg-[#f6f6f7] px-3 py-1 text-[12px] font-medium text-[#202223]">
                  Tunisie
                </span>
              </div>
            </CardSection>
          </Card>

          {/* Organisation */}
          <Card>
            <div className="flex items-center gap-1 px-5 pt-5 pb-1">
              <h2 className="text-[13.5px] font-semibold text-[#202223]">
                Organisation du produit
              </h2>
              <Info className="h-3.5 w-3.5 text-[#8c9196]" />
            </div>
            <CardBody>
              {/* Type */}
              <div className="space-y-1.5">
                <Label className="text-[13px] font-medium text-[#202223]">
                  Type
                </Label>
                <ShopifyInput
                  value={productType}
                  onChange={setProductType}
                  placeholder=""
                />
              </div>

              {/* Fournisseur */}
              <div className="space-y-1.5">
                <Label className="text-[13px] font-medium text-[#202223]">
                  Fournisseur
                </Label>
                <ShopifyInput
                  value={vendor}
                  onChange={setVendor}
                  placeholder=""
                />
              </div>

              {/* Collections */}
              <div className="space-y-1.5">
                <Label className="text-[13px] font-medium text-[#202223]">
                  Collections
                </Label>
                <div className="relative">
                  <input
                    value={collections}
                    onChange={(e) => setCollections(e.target.value)}
                    placeholder="Rechercher des collections…"
                    className="w-full rounded-lg border border-[#c9cccf] py-2 pl-8 pr-3 text-[13px] focus:border-[#008060] focus:outline-none focus:ring-2 focus:ring-[#008060]/20"
                  />
                  <Globe className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8c9196]" />
                </div>
              </div>

              {/* Balises */}
              <div className="space-y-1.5">
                <Label className="text-[13px] font-medium text-[#202223]">
                  Balises
                </Label>
                <ShopifyInput
                  value={tagsInput}
                  onChange={setTagsInput}
                  placeholder="été, soldes, nouveauté"
                />
                {/* Tag chips */}
                {tagsInput.trim() && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {tagsInput
                      .split(",")
                      .map((t) => t.trim())
                      .filter(Boolean)
                      .map((tag, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center rounded-full bg-[#f1f2f4] px-2.5 py-0.5 text-[12px] font-medium text-[#202223]"
                        >
                          {tag}
                        </span>
                      ))}
                  </div>
                )}
              </div>
            </CardBody>
          </Card>

          {/* Modèle de thème */}
          <Card>
            <CardSection title="Modèle de thème">
              <Select value={themeTemplate} onValueChange={(v: string | null) => setThemeTemplate(v ?? themeTemplate)}>
                <SelectTrigger className="h-9 rounded-lg border-[#c9cccf] text-[13px]">
                  <span>
                    Modèle par défaut :{" "}
                    {themeTemplate === "product" ? "Produit" : themeTemplate}
                  </span>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="product">Modèle par défaut : Produit</SelectItem>
                  <SelectItem value="product-full">Produit (pleine largeur)</SelectItem>
                  <SelectItem value="product-minimal">Produit (minimal)</SelectItem>
                </SelectContent>
              </Select>
            </CardSection>
          </Card>

          {/* Danger zone */}
          {!isNew && (
            <Card>
              <CardBody>
                <p className="text-[13px] font-semibold text-[#202223]">
                  Zone de danger
                </p>
                <p className="text-[12.5px] text-[#6d7175]">
                  La suppression d&apos;un produit est irréversible.
                </p>
                <button
                  onClick={async () => {
                    if (!confirm("Supprimer ce produit définitivement ?")) return;
                    await fetch(`/api/products/${productId}`, {
                      method: "DELETE",
                    });
                    router.push("/admin/products");
                  }}
                  className="w-full rounded-lg border border-[#ffc8c8] bg-[#fff4f4] px-4 py-2 text-[13px] font-medium text-[#d82c0d] transition-colors hover:bg-[#ffd9d9]"
                >
                  Supprimer ce produit
                </button>
              </CardBody>
            </Card>
          )}
        </div>
      </div>

      {/* Mobile save bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-end gap-3 border-t border-[#e4e5e7] bg-white px-4 py-3 shadow-lg lg:hidden">
        <Link href="/admin/products" className="text-[13px] text-[#6d7175]">
          Annuler
        </Link>
        <button
          onClick={handleSave}
          disabled={!title.trim() || saving}
          className="flex h-9 items-center gap-1.5 rounded-lg bg-[#008060] px-5 text-[13px] font-semibold text-white disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : null}
          Enregistrer
        </button>
      </div>
    </div>
  );
}
