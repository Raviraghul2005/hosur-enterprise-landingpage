"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Marquee from "react-fast-marquee";
import TiltedCard from "@/components/TiltedCard";
import {
  Menu,
  X,
  Wrench,
  Hammer,
  Gauge,
  ShieldCheck,
  Settings,
  Package,
  Star,
  Phone,
  Mail,
  MapPin,
  Building2,
  User,
  ArrowRight
} from "lucide-react";

// Image asset paths (mapped to the static public/ directory)
const heLogo = "/he_logo_v2.png";
const heroBg = "/generated_images/hero-bg.jpg";
const aboutStore = "/generated_images/about-store.jpg";
const prodFasteners = "/product_images/fasteners.jpg";
const prodTools = "/product_images/tools.jpg";
const prodPneumatics = "/product_images/pneumatics.jpg";
const prodSafety = "/product_images/safety.jpg";
const prodBearings = "/product_images/bearings.jpg";
const prodPaints = "/product_images/paints.jpg";
const galleryFasteners = "/generated_images/gallery-fasteners.jpg";
const galleryPowertools = "/generated_images/gallery-powertools.jpg";
const galleryPpe = "/generated_images/gallery-ppe.jpg";
const galleryBearings = "/generated_images/gallery-bearings.jpg";
const galleryStorefront = "/generated_images/gallery-storefront.jpg";
const tvsBanner = "/tvs.jpeg";

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Products", href: "#products" },
    { name: "Services", href: "#custom-services" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reviews", href: "#reviews" },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const company = formData.get("company") as string;
    const phone = formData.get("phone") as string;
    const email = formData.get("email") as string;
    const details = formData.get("details") as string;

    const message = `New Enquiry - Hosur Enterprises
----------------------------------
Name: ${name}
Company: ${company || "N/A"}
Phone: ${phone}
Email: ${email}

Requirement Details:
${details}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/918095638359?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");

    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <div className="bg-[var(--color-he-white)] text-[var(--color-he-text)] font-sans w-full overflow-x-hidden">
      {/* SECTION 1: HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-slate-200 py-2 shadow-md"
            : "bg-white/95 backdrop-blur-sm border-b border-slate-100 py-3"
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo — left */}
          <a href="#home" className="flex items-center flex-shrink-0">
            <img
              src={heLogo}
              alt="Hosur Enterprises"
              className="h-14 md:h-16 w-auto object-contain max-w-[220px]"
            />
          </a>

          {/* Nav links — centered */}
          <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[var(--color-he-navy)] hover:text-[var(--color-he-blue)] transition-colors text-sm font-semibold tracking-wide"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA — right */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden lg:inline-block bg-[var(--color-he-navy)] hover:bg-[var(--color-he-blue)] text-white px-5 py-2.5 rounded-md font-semibold transition-all duration-200 hover:scale-105 active:scale-95 shadow-sm"
            >
              Get a Quote
            </a>
            {/* Mobile Toggle */}
            <button
              className="lg:hidden text-[var(--color-he-navy)] p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <div
          className={`lg:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 transition-all duration-300 origin-top overflow-hidden shadow-lg ${
            mobileMenuOpen ? "max-h-[500px] border-b" : "max-h-0 border-transparent"
          }`}
        >
          <div className="flex flex-col py-4 px-4 gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={handleNavClick}
                className="text-[var(--color-he-navy)] hover:text-[var(--color-he-blue)] font-semibold py-2 border-b border-slate-100"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* SECTION 2: HERO */}
      <section id="home" className="relative min-h-[100dvh] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src={heroBg}
            alt="Industrial warehouse facility"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-he-navy)] via-transparent to-transparent"></div>
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-8 text-center max-w-5xl">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col items-center"
          >
            <motion.h1
              variants={fadeUpVariant}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 drop-shadow-lg"
            >
              Transforming Industries With <br className="hidden md:block" />
              <span className="text-[var(--color-he-blue)]">Premium-Grade</span> Solutions
            </motion.h1>
            <motion.p
              variants={fadeUpVariant}
              className="text-lg md:text-xl text-white/90 mb-10 max-w-3xl font-light"
            >
              Where expertise, innovation, and excellence converge to redefine service standards — your one-stop source for industrial fasteners, tools, safety, and hardware.
            </motion.p>
            <motion.div variants={fadeUpVariant} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <a
                href="#products"
                className="bg-[var(--color-he-blue)] hover:bg-blue-600 text-white px-8 py-4 rounded-md font-bold text-lg transition-transform hover:-translate-y-1 shadow-lg shadow-[var(--color-he-blue)]/30 flex items-center justify-center gap-2"
              >
                Explore Inventory <ArrowRight size={20} />
              </a>
              <a
                href="#contact"
                className="bg-transparent border-2 border-white hover:bg-white hover:text-[var(--color-he-navy)] text-white px-8 py-4 rounded-md font-bold text-lg transition-all hover:-translate-y-1 text-center"
              >
                Contact Us
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3: TRUSTED BRANDS — single-row colored wordmark marquee */}
      {(() => {
        const allBrands = [
          { name: "Bosch",         wordmark: "BOSCH",    bg: "#004B87", fg: "#fff", style: "sans",   category: "Power Tools"   },
          { name: "DeWalt",        wordmark: "DeWALT",   bg: "#FEBD17", fg: "#111", style: "bold",   category: "Power Tools"   },
          { name: "Makita",        wordmark: "makita",   bg: "#00A5A8", fg: "#fff", style: "sans",   category: "Power Tools"   },
          { name: "Hitachi",       wordmark: "HITACHI",  bg: "#E60026", fg: "#fff", style: "bold",   category: "Power Tools"   },
          { name: "Taparia",       wordmark: "TAPARIA",  bg: "#1a4fa0", fg: "#fff", style: "bold",   category: "Hand Tools"    },
          { name: "Stanley",       wordmark: "STANLEY",  bg: "#FFD200", fg: "#111", style: "bold",   category: "Hand Tools"    },
          { name: "Eastman",       wordmark: "EASTMAN",  bg: "#e85d04", fg: "#fff", style: "bold",   category: "Hand Tools"    },
          { name: "Inder",         wordmark: "INDER",    bg: "#166534", fg: "#fff", style: "bold",   category: "Hand Tools"    },
          { name: "Totem",         wordmark: "TOTEM",    bg: "#6d28d9", fg: "#fff", style: "bold",   category: "Cutting Tools" },
          { name: "Addison",       wordmark: "ADDISON",  bg: "#0c4a6e", fg: "#fff", style: "sans",   category: "Cutting Tools" },
          { name: "Janatics",      wordmark: "JANATICS", bg: "#92400e", fg: "#fff", style: "sans",   category: "Pneumatics"    },
          { name: "SPAC",          wordmark: "SPAC",     bg: "#134e4a", fg: "#fff", style: "bold",   category: "Pneumatics"    },
          { name: "Rolon",         wordmark: "ROLON",    bg: "#9d174d", fg: "#fff", style: "bold",   category: "Chains"        },
          { name: "Renold",        wordmark: "Renold",   bg: "#1e3a5f", fg: "#fff", style: "italic", category: "Chains"        },
          { name: "Diamond",       wordmark: "DIAMOND",  bg: "#1e40af", fg: "#fff", style: "bold",   category: "Chains"        },
          { name: "Udyogi",        wordmark: "UDYOGI",   bg: "#dc2626", fg: "#fff", style: "bold",   category: "Safety"        },
          { name: "Karam",         wordmark: "KARAM",    bg: "#d97706", fg: "#fff", style: "bold",   category: "Safety"        },
          { name: "Coatee",        wordmark: "COATEE",   bg: "#4338ca", fg: "#fff", style: "bold",   category: "Paints"        },
        ];

        const BrandCard = ({ b }: { b: typeof allBrands[0] }) => (
          <div
            className="mx-3 flex w-[156px] shrink-0 flex-col items-center justify-center gap-3 rounded-xl px-5 py-5 bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-md cursor-default"
            style={{
              borderTop: `3px solid ${b.bg}`,
              border: "1px solid #e8ecf0",
              borderTopWidth: "3px",
              borderTopColor: b.bg,
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            }}
          >
            <span
              className="select-none text-sm leading-none text-center tracking-wider"
              style={{
                color: b.bg,
                fontWeight: b.style === "bold" ? 900 : b.style === "italic" ? 600 : 700,
                fontStyle: b.style === "italic" ? "italic" : "normal",
                fontFamily: "'Segoe UI', system-ui, sans-serif",
              }}
            >
              {b.wordmark}
            </span>
            <div className="w-6 h-px bg-slate-200 rounded-full" />
            <span className="text-[10px] font-medium tracking-widest text-slate-400 text-center uppercase">
              {b.category}
            </span>
          </div>
        );

        return (
          <section className="py-20 overflow-hidden" style={{ background: "linear-gradient(160deg, #f0f4ff 0%, #e8eef8 40%, #f4f7fb 100%)" }}>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={staggerContainer}
              className="text-center mb-12 px-4"
            >
              <motion.p variants={fadeUpVariant} className="text-[var(--color-he-blue)] font-bold uppercase tracking-widest text-sm mb-3">
                Our Partners
              </motion.p>
              <motion.h2 variants={fadeUpVariant} className="text-3xl md:text-4xl font-bold text-[var(--color-he-navy)]">
                Trusted Brands We Carry
              </motion.h2>
              <motion.p variants={fadeUpVariant} className="text-slate-500 mt-3 max-w-xl mx-auto">
                Authorized distributor of India's and the world's most respected industrial brands.
              </motion.p>
              <motion.div variants={fadeUpVariant} className="mt-5 mx-auto w-16 h-1 rounded-full bg-[var(--color-he-blue)]" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="container mx-auto px-4 md:px-8 mb-14"
            >
              <p className="text-center text-[var(--color-he-blue)] font-bold uppercase tracking-widest text-sm mb-4">
                Featured Partner
              </p>
              <TiltedCard
                imageSrc={tvsBanner}
                altText="Hosur Enterprises — Authorised Distributor of TVS Fasteners"
              />
            </motion.div>

            <Marquee speed={36} gradient={false} pauseOnHover>
              {allBrands.map((b, i) => <BrandCard key={i} b={b} />)}
            </Marquee>
          </section>
        );
      })()}

      {/* SECTION 4: ABOUT US */}
      <section id="about" className="py-24 bg-[var(--color-he-white)] overflow-hidden">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariant}
              className="relative"
            >
              <div className="absolute -inset-4 bg-[var(--color-he-blue)]/10 rounded-3xl transform rotate-3"></div>
              <img
                src={aboutStore}
                alt="Hosur Enterprises Interior"
                className="relative rounded-2xl shadow-2xl object-cover w-full h-full max-h-[600px]"
              />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.span variants={fadeUpVariant} className="text-[var(--color-he-blue)] font-bold tracking-wider uppercase text-sm mb-2 block">
                About Us
              </motion.span>
              <motion.h2 variants={fadeUpVariant} className="text-4xl md:text-5xl font-extrabold text-[var(--color-he-navy)] mb-6 leading-tight">
                Where Expertise,<br /> Innovation &amp; Excellence Converge
              </motion.h2>
              <motion.p variants={fadeUpVariant} className="text-[var(--color-he-steel)] text-lg mb-8 leading-relaxed">
                We, at Hosur Enterprises, are a customer-centric company dedicated to delivering top-tier products and services. With a commitment to excellence, we strive to meet and exceed our customers' expectations. Our mission is to provide innovative solutions, responsive support, and ensuring our clients' success is our top priority.
              </motion.p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-12 pt-10 border-t border-gray-200">
                <motion.div variants={fadeUpVariant}>
                  <div className="text-4xl font-black text-[var(--color-he-blue)] mb-1">20+</div>
                  <div className="text-sm font-semibold text-[var(--color-he-muted)] uppercase tracking-wide">Years Experience</div>
                </motion.div>
                <motion.div variants={fadeUpVariant}>
                  <div className="text-4xl font-black text-[var(--color-he-blue)] mb-1">500+</div>
                  <div className="text-sm font-semibold text-[var(--color-he-muted)] uppercase tracking-wide">Product Lines</div>
                </motion.div>
                <motion.div variants={fadeUpVariant}>
                  <div className="text-4xl font-black text-[var(--color-he-blue)] mb-1">1000+</div>
                  <div className="text-sm font-semibold text-[var(--color-he-muted)] uppercase tracking-wide">Happy Clients</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CORE OFFERINGS GRID */}
      <section id="products" className="py-24 bg-[var(--color-he-navy)] text-white relative">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-5 pointer-events-none">
          <div className="absolute w-[800px] h-[800px] rounded-full border border-white top-[-400px] right-[-200px]"></div>
          <div className="absolute w-[600px] h-[600px] rounded-full border border-white top-[-300px] right-[-100px]"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="text-center mb-16 max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4">Our Core Offerings</h2>
            <p className="text-[var(--color-he-muted)] text-lg">Comprehensive industrial hardware solutions tailored for rigorous manufacturing demands.</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              {
                title: "Fasteners", icon: Wrench, img: prodFasteners,
                items: [
                  "Bolts — All grades (10.9, 8.8 & more)",
                  "Anchor Fasteners",
                  "Self-Drilling / Tapping Screws",
                  "Authorized Distributor: TVS Fasteners"
                ]
              },
              {
                title: "Power & Hand Tools", icon: Hammer, img: prodTools,
                items: [
                  "Power Tools — Bosch, DeWalt, Makita, Hitachi",
                  "Hand Tools — Taparia, Eastman, Stanley, Inder",
                  "Cutting Tools — Tap Sets & Drill Bits (Totem, Addison)",
                  "Welding Machines, Electrodes & Accessories"
                ]
              },
              {
                title: "Pneumatics & Hydraulics", icon: Gauge, img: prodPneumatics,
                items: [
                  "MS, SS, Brass & Hydraulic Fittings",
                  "Pneumatic Fittings — Janatics, SPAC",
                  "Pressure Gauges — Mahavir & Novatec",
                  "Braided Hoses, Hydraulic Hoses & Hose Clamps"
                ]
              },
              {
                title: "Lifting & Safety", icon: ShieldCheck, img: prodSafety,
                items: [
                  "Wire Rope Slings, Canvas Lifting Belts, D-Shackles",
                  "Turn Buckles, Lifting Chains, Chain Pulley Blocks",
                  "Hydraulic Pallet Trucks & Hydraulic Jacks",
                  "Safety Helmets, Gloves, Shoes, Jackets & PPE — Udyogi, Karam"
                ]
              },
              {
                title: "Power Transmission", icon: Settings, img: prodBearings,
                items: [
                  "All Types of Bearings",
                  "Chain Sprockets & Rolon Chain Links — Renold, Diamond",
                  "Full/Half Gear, Tyre, Spiders & Hydex Couplings",
                  "MS & SS Mesh"
                ]
              },
              {
                title: "Consumables & Paints", icon: Package, img: prodPaints,
                items: [
                  "Paints — Enamel, Epoxy, Primer, Thinner, Brushes (Coatee)",
                  "Rivets, Strapping Rolls, Strapping Clips, Sealing Wire",
                  "Gaskets, Gland Ropes & All Types of Adhesive Tapes",
                  "Eye Bolts, Ratchet Lashing Belts, Braided Hoses"
                ]
              }
            ].map((card, i) => (
              <motion.div
                key={i}
                variants={fadeUpVariant}
                className="bg-[var(--color-he-dark)] rounded-xl border border-white/10 hover:border-[var(--color-he-blue)] transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[var(--color-he-blue)]/10 group flex flex-col h-full overflow-hidden"
              >
                {/* Product image banner */}
                <div className="relative h-44 w-full overflow-hidden shrink-0">
                  <img
                    src={card.img}
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Dark gradient overlay so text stays readable */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-he-dark)] via-black/30 to-transparent" />
                  {/* Icon badge over image */}
                  <div className="absolute bottom-3 left-4 bg-[var(--color-he-blue)] w-10 h-10 rounded-lg flex items-center justify-center shadow-lg">
                    <card.icon className="text-white" size={20} />
                  </div>
                </div>

                {/* Card body */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-bold mb-4">{card.title}</h3>
                  <ul className="space-y-2.5 flex-1">
                    {card.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-white/70">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-he-blue)] mt-2 shrink-0"></span>
                        <span className="text-sm leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 6: CUSTOM MANUFACTURING BANNER */}
      <section id="custom-services" className="py-20 relative overflow-hidden bg-gradient-to-r from-[#0044CC] to-[var(--color-he-blue)] text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xNSkiLz48L3N2Zz4=')] opacity-30"></div>
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeUpVariant} className="text-3xl md:text-5xl font-bold mb-6">
              Special Requirements? We Build to Your Specifications.
            </motion.h2>
            <motion.p variants={fadeUpVariant} className="text-lg md:text-xl text-white/90 mb-10">
              We have the best arrangements for manufacturing made to custom drawings. Submit your drawings and specifications — we'll handle the precision engineering.
            </motion.p>
            <motion.a
              variants={fadeUpVariant}
              href="#contact"
              className="inline-block bg-white text-[var(--color-he-blue)] px-8 py-4 rounded-md font-bold text-lg hover:bg-gray-100 transition-transform hover:scale-105 shadow-xl"
            >
              Submit Your Specifications
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* SECTION 7: FACILITY & PRODUCT GALLERY */}
      <section id="gallery" className="py-24 bg-[var(--color-he-white)]">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-[var(--color-he-navy)] mb-4">Our Facility & Inventory</h2>
            <p className="text-[var(--color-he-steel)] text-lg">A glimpse into our well-stocked, highly organized warehouse setup.</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 auto-rows-[250px]"
          >
            <motion.div variants={fadeUpVariant} className="lg:col-span-2 row-span-2 overflow-hidden rounded-xl bg-gray-200">
              <img src={galleryFasteners} alt="Fasteners" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 cursor-pointer" />
            </motion.div>
            <motion.div variants={fadeUpVariant} className="overflow-hidden rounded-xl bg-gray-200">
              <img src={galleryStorefront} alt="Storefront" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 cursor-pointer" />
            </motion.div>
            <motion.div variants={fadeUpVariant} className="overflow-hidden rounded-xl bg-gray-200">
              <img src={galleryPowertools} alt="Power Tools" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 cursor-pointer" />
            </motion.div>
            <motion.div variants={fadeUpVariant} className="overflow-hidden rounded-xl bg-gray-200">
              <img src={galleryBearings} alt="Bearings" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 cursor-pointer" />
            </motion.div>
            <motion.div variants={fadeUpVariant} className="lg:col-span-2 overflow-hidden rounded-xl bg-gray-200">
              <img src={galleryPpe} alt="Safety Equipment" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 cursor-pointer" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 8: CLIENT TESTIMONIALS */}
      <section id="reviews" className="py-24 bg-gray-100">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-[var(--color-he-navy)] mb-4">What Our Clients Say</h2>
            <p className="text-[var(--color-he-steel)] font-medium">Based on verified Google Reviews</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              {
                name: "RAHBAR Travel",
                meta: "Local Guide · 70 reviews",
                stars: 5,
                text: "Good discount on tvs bolts and nuts. One stop shop for all hardware materials. Pressure gages, pneumatic fittings, MS, GI, SS fittings pipe fittings, hand tools and power tools. Very competitive rates. Would suggest all to contact HOSUR ENTERPRISES for all hardware requirements."
              },
              {
                name: "Abu Khan",
                meta: "9 reviews",
                stars: 5,
                text: "Authorized dealer for TVS bolt nuts. One stop store for all hardware items. Very good customer service."
              },
              {
                name: "Shakir Kalangi",
                meta: "9 reviews",
                stars: 5,
                text: "One of the leading importers & distributors for Fasteners... Best rates available."
              },
              {
                name: "Bilal Khan",
                meta: "1 review",
                stars: 5,
                text: "Dealer in tvs hardware, with best possible prices in the market."
              },
              {
                name: "Gopi Sri",
                meta: "Local Guide · 135 reviews",
                stars: 4,
                text: "Good for buying electrical hardware."
              },
              {
                name: "PRAKASH T",
                meta: "24 reviews",
                stars: 4,
                text: "Nice customer service."
              },
            ].map((review, i) => (
              <motion.div key={i} variants={fadeUpVariant} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col h-full">
                <div className="flex text-[var(--color-he-gold)] mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={18} fill={j < review.stars ? "currentColor" : "none"} stroke="currentColor" />
                  ))}
                </div>
                <p className="text-[var(--color-he-steel)] mb-6 flex-1 italic">"{review.text}"</p>
                <div>
                  <h4 className="font-bold text-[var(--color-he-navy)]">{review.name}</h4>
                  <p className="text-xs text-gray-400 mt-1 font-medium">{review.meta} · Google Review</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariant}
            className="mt-16 text-center"
          >
            <a
              href="https://maps.app.goo.gl/e6FtTbxySafuwM6j6?g_st=ac"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[var(--color-he-blue)] text-white font-semibold px-8 py-4 rounded-md shadow-lg shadow-[var(--color-he-blue)]/20 hover:-translate-y-1 transition-transform"
            >
              Read More Reviews on Google
            </a>
          </motion.div>
        </div>
      </section>

      {/* SECTION 9: CONTACT US & FOOTER */}
      <section id="contact" className="bg-[var(--color-he-navy)] text-white pt-24">
        <div className="container mx-auto px-4 md:px-8 pb-20">
          <div className="grid lg:grid-cols-12 gap-16">
            
            {/* Form Side */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariant}
              className="lg:col-span-7"
            >
              <h2 className="text-4xl md:text-5xl font-extrabold mb-8">Get in Touch</h2>
              {formSubmitted ? (
                <div className="bg-green-500/10 border border-green-500/30 text-green-400 p-6 rounded-xl flex flex-col items-center justify-center text-center h-[400px]">
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
                    <ShieldCheck size={32} className="text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Message Sent Successfully!</h3>
                  <p>Our team will get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm text-white/70 font-medium ml-1">Full Name</label>
                      <input
                        required
                        name="name"
                        type="text"
                        placeholder="John Doe"
                        className="w-full bg-[var(--color-he-dark)] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[var(--color-he-blue)] focus:ring-1 focus:ring-[var(--color-he-blue)] transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-white/70 font-medium ml-1">Company Name</label>
                      <input
                        name="company"
                        type="text"
                        placeholder="Acme Manufacturing"
                        className="w-full bg-[var(--color-he-dark)] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[var(--color-he-blue)] focus:ring-1 focus:ring-[var(--color-he-blue)] transition-all"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm text-white/70 font-medium ml-1">Phone Number</label>
                      <input
                        required
                        name="phone"
                        type="tel"
                        placeholder="+91 00000 00000"
                        className="w-full bg-[var(--color-he-dark)] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[var(--color-he-blue)] focus:ring-1 focus:ring-[var(--color-he-blue)] transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-white/70 font-medium ml-1">Email Address</label>
                      <input
                        required
                        name="email"
                        type="email"
                        placeholder="john@example.com"
                        className="w-full bg-[var(--color-he-dark)] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[var(--color-he-blue)] focus:ring-1 focus:ring-[var(--color-he-blue)] transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-white/70 font-medium ml-1">Requirement Details</label>
                    <textarea
                      required
                      name="details"
                      rows={5}
                      placeholder="Please describe the products, grades, or custom specifications you are looking for..."
                      className="w-full bg-[var(--color-he-dark)] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[var(--color-he-blue)] focus:ring-1 focus:ring-[var(--color-he-blue)] transition-all resize-y"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[var(--color-he-blue)] hover:bg-blue-600 text-white font-bold py-4 rounded-lg transition-transform hover:-translate-y-1"
                  >
                    Send Enquiry
                  </button>
                </form>
              )}
            </motion.div>

            {/* Contact Details & Map */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="lg:col-span-5 flex flex-col justify-between"
            >
              <div className="bg-[var(--color-he-dark)] p-8 rounded-xl border border-white/10 mb-8">
                <h3 className="text-xl font-bold mb-6 border-b border-white/10 pb-4">Contact Information</h3>
                <ul className="space-y-6">
                  <motion.li variants={fadeUpVariant} className="flex items-start gap-4">
                    <Phone className="text-[var(--color-he-blue)] shrink-0 mt-1" size={20} />
                    <div>
                      <p className="text-white font-medium">+91 43444 15843</p>
                      <p className="text-white font-medium">+91 80956 38359</p>
                    </div>
                  </motion.li>
                  <motion.li variants={fadeUpVariant} className="flex items-start gap-4">
                    <Mail className="text-[var(--color-he-blue)] shrink-0 mt-1" size={20} />
                    <p className="text-white font-medium break-all">hosurentrentr@yahoo.com</p>
                  </motion.li>
                  <motion.li variants={fadeUpVariant} className="flex items-start gap-4">
                    <User className="text-[var(--color-he-blue)] shrink-0 mt-1" size={20} />
                    <p className="text-white/80"><span className="font-medium text-white">Proprietor:</span> Shabbir Shakir</p>
                  </motion.li>
                  <motion.li variants={fadeUpVariant} className="flex items-start gap-4">
                    <Building2 className="text-[var(--color-he-blue)] shrink-0 mt-1" size={20} />
                    <p className="text-white/80"><span className="font-medium text-white">GSTN:</span> 33FJNPS1004K1Z4</p>
                  </motion.li>
                  <motion.li variants={fadeUpVariant} className="flex items-start gap-4">
                    <MapPin className="text-[var(--color-he-blue)] shrink-0 mt-1" size={20} />
                    <p className="text-white/80 leading-snug">
                      No.42, Sri Mahalakshmi Building,<br />
                      Bangalore Bypass Road,<br />
                      Hosur - 635109 (INDIA)
                    </p>
                  </motion.li>
                </ul>
              </div>

              <motion.div variants={fadeUpVariant} className="w-full h-[250px] rounded-xl overflow-hidden border border-white/10 shadow-lg">
                <iframe
                  title="Hosur Enterprises Location"
                  src="https://maps.google.com/maps?q=The+Hosur+Enterprises,+Hosur,+Tamil+Nadu,+India&output=embed&z=17"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="bg-[#060E1F] py-6 text-center border-t border-white/5">
          <p className="text-[var(--color-he-muted)] text-sm">
            Copyright © {new Date().getFullYear()} Hosur Enterprises. All rights reserved.
          </p>
        </div>
      </section>
    </div>
  );
}
