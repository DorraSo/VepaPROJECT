"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

/* ─── NAVBAR ──────────────────────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "all 0.3s ease",
        background: scrolled ? "rgba(255,255,255,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #e5e5e5" : "1px solid transparent",
      }}
    >
      <nav
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 32,
              height: 32,
              background: "#000",
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ color: "#fff", fontSize: 14, fontWeight: 800 }}>V</span>
          </div>
          <span style={{ fontSize: 18, fontWeight: 800, color: "#000", letterSpacing: "-0.5px" }}>
            vera<span style={{ fontWeight: 400 }}>para</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul
          style={{
            display: "flex",
            listStyle: "none",
            margin: 0,
            padding: 0,
            gap: 32,
          }}
          className="desktop-nav"
        >
          {["Accueil", "Produits", "Marques", "Conseils", "Contact"].map((l) => (
            <li key={l}>
              <Link
                href="#"
                style={{
                  textDecoration: "none",
                  color: "#333",
                  fontSize: 14,
                  fontWeight: 500,
                  letterSpacing: "0.01em",
                }}
              >
                {l}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Link
            href="#"
            style={{
              textDecoration: "none",
              background: "#000",
              color: "#fff",
              padding: "8px 18px",
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.02em",
              whiteSpace: "nowrap",
            }}
          >
            Boutique →
          </Link>
          {/* Burger */}
          <button
            onClick={() => setOpen(!open)}
            style={{
              display: "none",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 4,
              fontSize: 22,
              lineHeight: 1,
            }}
            className="burger-btn"
            aria-label="Menu"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className="mobile-menu"
        style={{
          maxHeight: open ? 300 : 0,
          overflow: "hidden",
          transition: "max-height 0.3s ease",
          background: "#fff",
          borderTop: "1px solid #eee",
        }}
      >
        {["Accueil", "Produits", "Marques", "Conseils", "Contact"].map((l) => (
          <Link
            key={l}
            href="#"
            onClick={() => setOpen(false)}
            style={{
              display: "block",
              padding: "14px 24px",
              textDecoration: "none",
              color: "#000",
              fontSize: 15,
              fontWeight: 500,
              borderBottom: "1px solid #f5f5f5",
            }}
          >
            {l}
          </Link>
        ))}
      </div>
    </header>
  );
}

/* ─── HERO ────────────────────────────────────────────────────────────────── */
function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        background: "#fff",
        position: "relative",
        overflow: "hidden",
        paddingTop: 64,
      }}
    >
      {/* Background grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(#f0f0f0 1px, transparent 1px), linear-gradient(90deg, #f0f0f0 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          opacity: 0.5,
          pointerEvents: "none",
        }}
      />

      {/* Large background letter */}
      <div
        style={{
          position: "absolute",
          right: "-5%",
          top: "50%",
          transform: "translateY(-50%)",
          fontSize: "clamp(200px, 30vw, 400px)",
          fontWeight: 900,
          color: "#f5f5f5",
          lineHeight: 1,
          userSelect: "none",
          pointerEvents: "none",
          letterSpacing: "-0.05em",
        }}
      >
        VP
      </div>

      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "80px 24px",
          width: "100%",
          position: "relative",
        }}
      >
        <div className="hero-grid">
          {/* Left */}
          <div
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.8s ease",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                border: "1px solid #000",
                borderRadius: 100,
                padding: "6px 14px",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 28,
                color: "#000",
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#000",
                  display: "inline-block",
                }}
              />
              Nouvelle collection 2025
            </div>

            <h1
              style={{
                fontSize: "clamp(40px, 7vw, 80px)",
                fontWeight: 900,
                lineHeight: 1.0,
                letterSpacing: "-0.04em",
                color: "#000",
                margin: "0 0 24px",
              }}
            >
              Votre beauté,
              <br />
              <span
                style={{
                  WebkitTextStroke: "2px #000",
                  color: "transparent",
                }}
              >
                naturelle
              </span>
              <br />
              ment sublimée.
            </h1>

            <p
              style={{
                fontSize: 16,
                color: "#555",
                lineHeight: 1.7,
                maxWidth: 460,
                marginBottom: 36,
              }}
            >
              Découvrez notre sélection premium de produits de para-pharmacie. Authenticité garantie, livrés partout en Tunisie.
            </p>

            {/* Tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 40 }}>
              {["Livraison gratuite dès 50 DT", "100% Authentique", "Conseils experts"].map((t) => (
                <span
                  key={t}
                  style={{
                    border: "1px solid #ddd",
                    borderRadius: 100,
                    padding: "5px 14px",
                    fontSize: 12,
                    fontWeight: 500,
                    color: "#444",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 56 }}>
              <Link
                href="#"
                style={{
                  textDecoration: "none",
                  background: "#000",
                  color: "#fff",
                  padding: "14px 28px",
                  borderRadius: 10,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.02em",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                Explorer la boutique →
              </Link>
              <Link
                href="#"
                style={{
                  textDecoration: "none",
                  background: "#fff",
                  color: "#000",
                  padding: "14px 28px",
                  borderRadius: 10,
                  fontSize: 14,
                  fontWeight: 600,
                  border: "1.5px solid #ddd",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                Nos conseils santé
              </Link>
            </div>

            {/* Stats */}
            <div style={{ display: "flex", gap: 40 }}>
              {[
                { value: "2 500+", label: "Produits" },
                { value: "50K+", label: "Clients" },
                { value: "4.9★", label: "Note moyenne" },
              ].map((s) => (
                <div key={s.label}>
                  <div style={{ fontSize: 24, fontWeight: 900, color: "#000", letterSpacing: "-0.03em" }}>
                    {s.value}
                  </div>
                  <div style={{ fontSize: 12, color: "#888", marginTop: 2, fontWeight: 500 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — abstract visual */}
          <div
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.8s ease 0.2s",
            }}
            className="hero-visual"
          >
            <div style={{ position: "relative" }}>
              {/* Big circle */}
              <div
                style={{
                  width: "clamp(280px, 40vw, 460px)",
                  height: "clamp(280px, 40vw, 460px)",
                  borderRadius: "50%",
                  border: "2px solid #000",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  margin: "0 auto",
                }}
              >
                {/* Inner circle */}
                <div
                  style={{
                    width: "70%",
                    height: "70%",
                    borderRadius: "50%",
                    background: "#000",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "column",
                  }}
                >
                  <span style={{ color: "#fff", fontSize: "clamp(14px, 2vw, 18px)", fontWeight: 700, letterSpacing: "0.1em" }}>
                    VERA PARA
                  </span>
                  <span style={{ color: "#999", fontSize: 11, marginTop: 4, letterSpacing: "0.15em" }}>PARA-PHARMACIE</span>
                </div>

                {/* Orbiting label — top */}
                <div
                  style={{
                    position: "absolute",
                    top: -16,
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "#fff",
                    border: "1.5px solid #000",
                    borderRadius: 8,
                    padding: "6px 14px",
                    fontSize: 12,
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                >
                  ✓ Authentique
                </div>

                {/* Orbiting label — right */}
                <div
                  style={{
                    position: "absolute",
                    right: -20,
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "#000",
                    color: "#fff",
                    borderRadius: 8,
                    padding: "6px 14px",
                    fontSize: 12,
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                  }}
                >
                  12K+ avis ★4.9
                </div>

                {/* Orbiting label — bottom */}
                <div
                  style={{
                    position: "absolute",
                    bottom: -16,
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "#fff",
                    border: "1.5px solid #ddd",
                    borderRadius: 8,
                    padding: "6px 14px",
                    fontSize: 12,
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                    color: "#333",
                  }}
                >
                  Livraison 24–48h 🚀
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── CATEGORIES ─────────────────────────────────────────────────────────── */
function Categories() {
  const cats = [
    { icon: "💆", name: "Soin visage", count: "320 produits" },
    { icon: "🌿", name: "Bien-être", count: "180 produits" },
    { icon: "💊", name: "Santé", count: "450 produits" },
    { icon: "👶", name: "Bébé & Enfant", count: "210 produits" },
    { icon: "☀️", name: "Solaire", count: "130 produits" },
    { icon: "💇", name: "Cheveux", count: "280 produits" },
  ];

  return (
    <section style={{ background: "#fafafa", padding: "80px 0", borderTop: "1px solid #eee" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#888", marginBottom: 10 }}>
            Nos univers
          </p>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, letterSpacing: "-0.03em", color: "#000", margin: 0 }}>
            Trouvez ce qu'il vous faut
          </h2>
        </div>

        <div className="cat-grid">
          {cats.map((c) => (
            <Link
              key={c.name}
              href="#"
              style={{
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
                padding: "28px 16px",
                border: "1.5px solid #e5e5e5",
                borderRadius: 16,
                background: "#fff",
                transition: "all 0.2s ease",
                cursor: "pointer",
              }}
              className="cat-card"
            >
              <div style={{ fontSize: 32 }}>{c.icon}</div>
              <div style={{ textAlign: "center" }}>
                <p style={{ fontSize: 14, fontWeight: 700, color: "#000", margin: "0 0 2px" }}>{c.name}</p>
                <p style={{ fontSize: 12, color: "#888", margin: 0 }}>{c.count}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── WHY US ─────────────────────────────────────────────────────────────── */
function WhyUs() {
  const items = [
    { num: "01", title: "Authenticité garantie", desc: "Tous nos produits proviennent directement des fabricants ou distributeurs officiels." },
    { num: "02", title: "Sélection naturelle", desc: "Nous privilégions les formules respectueuses de votre santé et de l'environnement." },
    { num: "03", title: "Livraison rapide", desc: "Livraison express en 24–48h partout en Tunisie avec suivi en temps réel." },
    { num: "04", title: "Conseils d'experts", desc: "Notre équipe de pharmaciens répond à vos questions pour vous guider au mieux." },
  ];

  return (
    <section style={{ background: "#fff", padding: "80px 0", borderTop: "1px solid #eee" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#888", marginBottom: 10 }}>
            Pourquoi nous choisir
          </p>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 900, letterSpacing: "-0.03em", color: "#000", margin: 0 }}>
            L'excellence à votre service
          </h2>
        </div>

        <div className="why-grid">
          {items.map((item) => (
            <div
              key={item.num}
              style={{
                borderTop: "2px solid #000",
                paddingTop: 24,
              }}
            >
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", color: "#aaa", marginBottom: 10 }}>{item.num}</p>
              <h3 style={{ fontSize: 18, fontWeight: 800, color: "#000", margin: "0 0 10px", letterSpacing: "-0.02em" }}>{item.title}</h3>
              <p style={{ fontSize: 14, color: "#666", lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── PROMO ───────────────────────────────────────────────────────────────── */
function Promo() {
  return (
    <section style={{ background: "#000", padding: "80px 24px" }}>
      <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
        <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#666", marginBottom: 16 }}>
          Offre limitée
        </p>
        <h2 style={{ fontSize: "clamp(28px, 5vw, 52px)", fontWeight: 900, color: "#fff", letterSpacing: "-0.03em", margin: "0 0 14px" }}>
          −20% sur votre<br />première commande
        </h2>
        <p style={{ color: "#666", fontSize: 15, marginBottom: 36 }}>
          Inscrivez-vous à notre newsletter et recevez votre code de réduction.
        </p>
        <form
          onSubmit={(e) => e.preventDefault()}
          style={{ display: "flex", gap: 10, maxWidth: 420, margin: "0 auto", flexWrap: "wrap" }}
        >
          <input
            type="email"
            placeholder="votre@email.com"
            style={{
              flex: 1,
              minWidth: 200,
              padding: "13px 16px",
              borderRadius: 10,
              border: "1.5px solid #333",
              background: "transparent",
              color: "#fff",
              fontSize: 14,
              outline: "none",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "13px 22px",
              borderRadius: 10,
              border: "none",
              background: "#fff",
              color: "#000",
              fontSize: 14,
              fontWeight: 700,
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            Je m'inscris
          </button>
        </form>
      </div>
    </section>
  );
}

/* ─── FOOTER ─────────────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer style={{ background: "#0a0a0a", color: "#fff", padding: "56px 24px 32px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="footer-grid" style={{ marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <div style={{ width: 30, height: 30, background: "#fff", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: "#000", fontSize: 13, fontWeight: 900 }}>V</span>
              </div>
              <span style={{ fontSize: 17, fontWeight: 800 }}>vera<span style={{ fontWeight: 400 }}>para</span></span>
            </div>
            <p style={{ fontSize: 13, color: "#555", lineHeight: 1.7, maxWidth: 220 }}>
              Votre para-pharmacie en ligne de confiance en Tunisie depuis 2020.
            </p>
          </div>

          {[
            { title: "Boutique", links: ["Tous les produits", "Nouveautés", "Promotions", "Marques"] },
            { title: "Aide", links: ["FAQ", "Livraison", "Retours", "Contact"] },
            { title: "Contact", links: ["+216 70 000 000", "contact@verapara.tn", "Tunis, Tunisie"] },
          ].map((col) => (
            <div key={col.title}>
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#444", marginBottom: 16 }}>
                {col.title}
              </p>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {col.links.map((l) => (
                  <li key={l}>
                    <Link href="#" style={{ textDecoration: "none", fontSize: 13, color: "#555", transition: "color 0.2s" }}>
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid #1a1a1a", paddingTop: 24, display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12 }}>
          <p style={{ fontSize: 12, color: "#444", margin: 0 }}>© 2025 Vera Para. Tous droits réservés.</p>
          <div style={{ display: "flex", gap: 20 }}>
            {["Mentions légales", "Confidentialité", "CGV"].map((l) => (
              <Link key={l} href="#" style={{ fontSize: 12, color: "#444", textDecoration: "none" }}>{l}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── PAGE ────────────────────────────────────────────────────────────────── */
export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Categories />
      <WhyUs />
      <Promo />
      <Footer />
    </main>
  );
}
