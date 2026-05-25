import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { FooterMini } from "@/components/Footer";
import { CatalogClient } from "./CatalogClient";

export const metadata = {
  title: "Catálogo — Vértice Motors",
  description: "Catálogo completo de vehículos. Filtra por marca, precio, kilometraje, año, tipo y transmisión."
};

export default function CatalogPage() {
  return (
    <>
      <Navbar alwaysScrolled />
      <main className="container">
        <Suspense fallback={<div style={{ paddingTop: 200 }} />}>
          <CatalogClient />
        </Suspense>
      </main>
      <FooterMini />
    </>
  );
}
