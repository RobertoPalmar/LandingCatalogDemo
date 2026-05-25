"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { IconArrowRight } from "@/components/icons";

export function Navbar({ alwaysScrolled = false }: { alwaysScrolled?: boolean }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(alwaysScrolled);

  useEffect(() => {
    if (alwaysScrolled) return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [alwaysScrolled]);

  const isActive = (href: string, exact = false) => {
    if (exact) return pathname === href;
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="container inner">
        <Link className="logo" href="/">
          <span className="logo-mark">V</span>
          <span>Vértice Motors</span>
        </Link>
        <nav className="nav-links">
          <Link href="/" className={isActive("/", true) ? "active" : ""}>Inicio</Link>
          <Link href="/catalogo" className={isActive("/catalogo") ? "active" : ""}>Catálogo</Link>
          <Link href="/#sobre">Nosotros</Link>
          <Link href="/#ubicaciones">Ubicaciones</Link>
          <Link href="/#contacto">Contacto</Link>
        </nav>
        <Link className="btn btn-primary btn-sm" href="/catalogo">
          Ver catálogo
          <IconArrowRight />
        </Link>
      </div>
    </header>
  );
}
