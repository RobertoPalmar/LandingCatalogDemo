import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { FooterMini } from "@/components/Footer";
import { VEHICLES } from "@/lib/data/vehicles";
import { DetailClient } from "./DetailClient";

export function generateStaticParams() {
  return VEHICLES.map((v) => ({ id: v.id }));
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const v = VEHICLES.find((x) => x.id === params.id);
  if (!v) return { title: "Detalle — Vértice Motors" };
  return { title: `${v.marca} ${v.modelo} — Vértice Motors` };
}

export default function DetailPage({ params }: { params: { id: string } }) {
  const initial = VEHICLES.find((v) => v.id === params.id);
  if (!initial) notFound();

  return (
    <>
      <Navbar alwaysScrolled />
      <DetailClient id={params.id} initial={initial} />
      <FooterMini />
    </>
  );
}
