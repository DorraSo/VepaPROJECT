"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ShoppingCart,
  Menu,
  X,
  ChevronRight,
  ShieldCheck,
  Truck,
  HeartHandshake,
  Clock,
  Star,
  Heart,
} from "lucide-react";

/* ─── NAVBAR ──────────────────────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white shadow-sm`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30 group-hover:scale-105 transition-transform">
              <span className="text-white font-bold text-xl leading-none">V</span>
            </div>
            <span className="text-2xl font-black text-slate-900 tracking-tight">
              Vera<span className="font-medium text-primary">para</span>
            </span>
          </Link>


          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Search Bar UI (Desktop) */}
            <div className="hidden lg:flex items-center relative">
              <input
                type="text"
                placeholder="Rechercher un produit..."
                className="w-64 pl-10 pr-4 py-2 rounded-full bg-slate-100/80 border-transparent focus:bg-white focus:border-primary/30 focus:ring-2 focus:ring-primary/20 text-sm transition-all outline-none"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            </div>

            {/* Icons */}
            <button className="p-2 text-slate-600 hover:text-primary transition-colors lg:hidden">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 text-slate-600 hover:text-primary transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              className="p-2 text-slate-600 md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Category Navigation Bar */}
      <div className="hidden md:block border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 overflow-x-auto no-scrollbar gap-6">
            <Link href="#" className="flex items-center gap-2 text-[#ff6b6b] font-black text-sm tracking-wide shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              BÉBÉ ET MAMAN
            </Link>
            <div className="w-px h-6 bg-slate-200 shrink-0"></div>
            <div className="flex items-center justify-between flex-1 gap-6 min-w-max">
              {[
                "Visage", "Cheveux", "Corps", "Compléments alimentaires", 
                "Hygiène", "Solaires", "Bio & naturel", "Matériel médical", "Homme"
              ].map((cat) => (
                <Link key={cat} href="#" className="text-[13px] font-bold text-slate-500 hover:text-slate-900 transition-colors uppercase tracking-tight">
                  {cat}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2">
              {["Accueil", "Produits", "Catégories", "Promotions", "Contact"].map((item) => (
                <Link
                  key={item}
                  href="#"
                  className="block px-4 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-primary rounded-lg transition-colors"
                >
                  {item}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

/* ─── HERO ────────────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="relative pt-40 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-primary-100/50 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-blue-50 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Livraison gratuite dès 50 DT
            </div>
            <h1 className="text-5xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[1.1] mb-6">
              Votre santé, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-400">
                notre priorité.
              </span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg">
              Découvrez notre sélection premium de produits parapharmaceutiques. Qualité, authenticité et conseils d'experts, directement chez vous.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button className="px-8 py-4 bg-primary hover:bg-primary-600 text-white rounded-full font-bold transition-all hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 flex items-center gap-2">
                Acheter maintenant <ChevronRight className="w-4 h-4" />
              </button>
              <button className="px-8 py-4 bg-white text-slate-700 rounded-full font-bold border border-slate-200 hover:border-primary/50 hover:bg-slate-50 transition-all">
                Voir les marques
              </button>
            </div>
            
            <div className="mt-12 flex items-center gap-8">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <img key={i} src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" className="w-12 h-12 rounded-full border-2 border-white object-cover" />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-sm font-medium text-slate-600"><strong className="text-slate-900">4.9/5</strong> (2000+ avis)</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative lg:ml-auto"
          >
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/20 aspect-[4/5] max-w-md mx-auto border-8 border-white">
              <img
                src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800"
                alt="Produits de soin"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-sm">Produits 100% Originaux</p>
                      <p className="text-xs text-slate-500">Certifiés par les laboratoires</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }} 
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-12 -left-12 bg-white px-6 py-4 rounded-2xl shadow-xl hidden md:block"
            >
              <p className="text-sm text-slate-500 font-medium mb-1">Nouveauté</p>
              <p className="font-bold text-primary">Gamme Solaire 2025</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── CATEGORIES ─────────────────────────────────────────────────────────── */
function Categories() {
  const categories = [
    { name: "Soin Visage", img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=400", color: "bg-pink-50" },
    { name: "Soin Corps", img: "https://images.unsplash.com/photo-1556228720-1c27befd6ce2?auto=format&fit=crop&q=80&w=400", color: "bg-blue-50" },
    { name: "Capillaire", img: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&q=80&w=400", color: "bg-amber-50" },
    { name: "Bébé & Maman", img: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=400", color: "bg-emerald-50" },
    { name: "Compléments", img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400", color: "bg-purple-50" },
    { name: "Hygiène", img: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&q=80&w=400", color: "bg-cyan-50" },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Explorer par univers</h2>
            <p className="text-slate-500">Trouvez facilement ce dont vous avez besoin.</p>
          </div>
          <Link href="#" className="hidden sm:flex items-center gap-1 font-semibold text-primary hover:text-primary-600">
            Tout voir <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="group cursor-pointer"
            >
              <div className={`relative aspect-square rounded-2xl ${cat.color} mb-3 overflow-hidden p-4 flex items-center justify-center transition-shadow group-hover:shadow-lg`}>
                <img src={cat.img} alt={cat.name} className="w-full h-full object-cover rounded-xl shadow-sm mix-blend-multiply transition-transform duration-500 group-hover:scale-110" />
              </div>
              <h3 className="font-bold text-center text-slate-800 group-hover:text-primary transition-colors">{cat.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── PRODUCTS ───────────────────────────────────────────────────────────── */
function Products() {
  const products = [
    { id: 1, name: "SVR SEBIACLEAR GEL MOUSSANT 400ML", brand: "SVR", price: "51,099", oldPrice: "56,777", img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=400", badge: "-10%" },
    { id: 2, name: "CLARENIA HB3 CREME HYDRATANTE VISAGE LEGERE 50ML", brand: "CLARENIA", price: "27,707", oldPrice: "39,582", img: "https://images.unsplash.com/photo-1556228720-1c27befd6ce2?auto=format&fit=crop&q=80&w=400", badge: "-30%" },
    { id: 3, name: "SVR TOPIALYSE GEL LAVANT FLACON POMPE 1L", brand: "SVR", price: "40,199", oldPrice: "44,666", img: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&q=80&w=400", badge: "-10%" },
    { id: 4, name: "GEL NETTOYANT MOUSSANT PURIFIANT", brand: "AVENE", price: "38,900", oldPrice: "45,000", img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400", badge: "-13%" },
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-4">Nos meilleures ventes</h2>
          <p className="text-slate-500">Les produits favoris de nos clients, recommandés par nos pharmaciens.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((prod, idx) => (
            <motion.div
              key={prod.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col group"
            >
              <div className="aspect-[4/5] bg-[#f5f5f5] rounded-xl mb-4 overflow-hidden relative border border-slate-100">
                {prod.badge && (
                  <span className="absolute top-3 left-3 z-10 px-2.5 py-1 bg-[#ff7a45] text-white text-xs font-bold rounded shadow-sm">
                    {prod.badge}
                  </span>
                )}
                <img src={prod.img} alt={prod.name} className="w-full h-full object-cover mix-blend-multiply p-4" />
                
                {/* Hover Overlay "JE CRAQUE" */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-black text-xl tracking-wider">JE CRAQUE</span>
                </div>
              </div>
              
              <div className="flex-1 space-y-1 mb-4">
                <p className="text-sm font-semibold text-slate-600 uppercase">{prod.brand}</p>
                <h3 className="font-medium text-slate-800 text-sm uppercase leading-snug line-clamp-2 min-h-[2.5rem]">{prod.name}</h3>
                <div className="flex items-end gap-2 mt-2 pt-2">
                  <span className="text-lg font-bold text-slate-900">{prod.price} TND TTC</span>
                  {prod.oldPrice && <span className="text-sm text-slate-400 line-through pb-0.5">{prod.oldPrice} TND</span>}
                </div>
              </div>

              <div className="flex gap-2 mt-auto">
                <button className="flex-1 bg-[#10b981] hover:bg-[#059669] text-white font-bold py-2.5 rounded-md flex items-center justify-center gap-2 transition-colors">
                  Ajouter au panier <ShoppingCart className="w-4 h-4" />
                </button>
                <button className="w-11 h-11 border border-[#10b981] text-[#10b981] hover:bg-[#10b981] hover:text-white flex items-center justify-center rounded-md transition-colors">
                  <Heart className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── WHY CHOOSE US ──────────────────────────────────────────────────────── */
function WhyChooseUs() {
  const features = [
    { icon: <ShieldCheck className="w-6 h-6" />, title: "100% Authentique", desc: "Produits certifiés d'origine." },
    { icon: <Truck className="w-6 h-6" />, title: "Livraison Rapide", desc: "24-48h partout en Tunisie." },
    { icon: <HeartHandshake className="w-6 h-6" />, title: "Conseils d'experts", desc: "Pharmaciens à votre écoute." },
    { icon: <Clock className="w-6 h-6" />, title: "Support 7j/7", desc: "Service client réactif." },
  ];

  return (
    <section className="py-16 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feat, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                {feat.icon}
              </div>
              <h3 className="font-bold text-slate-900 mb-1">{feat.title}</h3>
              <p className="text-sm text-slate-500">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



/* ─── FOOTER ─────────────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="bg-slate-50 pt-20 pb-10 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-lg leading-none">V</span>
              </div>
              <span className="text-xl font-black text-slate-900 tracking-tight">
                Vera<span className="font-medium text-primary">para</span>
              </span>
            </Link>
            <p className="text-slate-500 mb-6 max-w-sm leading-relaxed">
              Votre parapharmacie en ligne de confiance. Nous sélectionnons les meilleurs produits pour votre santé et votre bien-être.
            </p>
            <div className="flex gap-4">
              {/* Social placeholders */}
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary transition-colors cursor-pointer">
                  <div className="w-4 h-4 rounded-full bg-current opacity-50" />
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-6">Catalogue</h4>
            <ul className="space-y-4">
              {["Soins Visage", "Soins Corps", "Capillaire", "Solaire", "Bébé"].map(link => (
                <li key={link}><Link href="#" className="text-slate-500 hover:text-primary transition-colors">{link}</Link></li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-6">Informations</h4>
            <ul className="space-y-4">
              {["À propos de nous", "Livraison", "Retours & Remboursements", "FAQ", "Blog Santé"].map(link => (
                <li key={link}><Link href="#" className="text-slate-500 hover:text-primary transition-colors">{link}</Link></li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-6">Contact</h4>
            <ul className="space-y-4 text-slate-500">
              <li>+216 70 000 000</li>
              <li>contact@verapara.tn</li>
              <li>Tunis, Tunisie</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-400 text-sm">© 2025 Verapara. Tous droits réservés.</p>
          <div className="flex gap-6 text-sm">
            <Link href="#" className="text-slate-400 hover:text-slate-900 transition-colors">Politique de confidentialité</Link>
            <Link href="#" className="text-slate-400 hover:text-slate-900 transition-colors">CGV</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── PAGE ENTRY ─────────────────────────────────────────────────────────── */
export default function Home() {
  return (
    <div className="min-h-screen font-sans selection:bg-primary/20 selection:text-primary-600">
      <Navbar />
      <main>
        <Hero />
        <WhyChooseUs />
        <Categories />
        <Products />
      </main>
      <Footer />
    </div>
  );
}
