"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Package,
  FolderTree,
  ChevronLeft,
  Menu,
  X,
  Store,
} from "lucide-react";
import { useState } from "react";


const navItems = [
  {
    label: "Tableau de bord",
    href: "/admin",
    icon: LayoutGrid,
  },
  {
    label: "Catégories",
    href: "/admin/categories",
    icon: FolderTree,
  },
  {
    label: "Produits",
    href: "/admin/products",
    icon: Package,
  },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#f1f2f4]" style={{ fontFamily: "var(--font-inter, 'Inter', sans-serif)" }}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar — Shopify dark navy */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[248px] flex-col bg-[#1a1d21] transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo / store name */}
        <div className="flex h-[56px] items-center justify-between px-3 border-b border-white/[0.08]">
          <Link
            href="/admin"
            className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-white/[0.06]"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#008060] shadow-sm">
              <Store className="h-4 w-4 text-white" />
            </div>
            <div className="leading-none">
              <span className="block text-[13px] font-semibold text-white tracking-tight">
                Verapara
              </span>
              <span className="block text-[11px] text-white/40 mt-0.5">
                Boutique en ligne
              </span>
            </div>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-md p-1 text-white/50 hover:text-white lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Section label */}
        <div className="px-4 pt-4 pb-1">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-white/30">
            Boutique
          </span>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-2 pb-2 space-y-0.5">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/admin" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`group flex items-center gap-2.5 rounded-lg px-3 py-[7px] text-[13.5px] font-medium transition-all duration-100 ${
                  isActive
                    ? "bg-white/[0.12] text-white"
                    : "text-white/60 hover:bg-white/[0.07] hover:text-white/90"
                }`}
              >
                <item.icon
                  className={`h-4 w-4 shrink-0 transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-white/40 group-hover:text-white/70"
                  }`}
                />
                {item.label}
                {isActive && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#00b374]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-white/[0.08] p-2">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-lg px-3 py-[7px] text-[13px] font-medium text-white/40 transition-colors hover:bg-white/[0.06] hover:text-white/70"
          >
            <ChevronLeft className="h-4 w-4" />
            Voir la boutique
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex h-[56px] shrink-0 items-center gap-3 border-b border-[#dde0e4] bg-white px-4 lg:px-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="rounded-md p-1.5 text-gray-500 hover:bg-gray-100 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex-1" />

        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-[960px] px-4 py-8 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
