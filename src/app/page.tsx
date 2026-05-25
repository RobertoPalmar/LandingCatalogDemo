import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PromoModal } from "@/components/PromoModal";
import { Reveal } from "@/components/Reveal";
import { Counter } from "@/components/Counter";
import { VehicleCard } from "@/components/VehicleCard";
import { LocationCard } from "@/components/LocationCard";
import { ContactForm } from "@/components/ContactForm";
import {
  IconArrowRight, IconArrowUpRight, IconCalendar,
  IconFacebook, IconInstagram, IconMail, IconTiktok, IconWhatsapp, IconYoutube, TipoIcon
} from "@/components/icons";
import { VEHICLES } from "@/lib/data/vehicles";
import { LOCATIONS } from "@/lib/data/locations";
import { typeLabel } from "@/lib/helpers";
import type { Tipo } from "@/lib/types";

const TYPES: Tipo[] = ["moto", "sedan", "pickup", "deportivo", "electrico", "hatchback"];

export default function HomePage() {
  const featured = VEHICLES.filter((v) => v.destacado).slice(0, 8);

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg">
          <img
            src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=2400&q=85&auto=format&fit=crop"
            alt="Vehículo en exposición"
          />
        </div>
        <div className="hero-overlay" />
        <div className="container hero-inner">
          <div className="eyebrow"><span className="dot" />Concesionario oficial · 4 sucursales activas</div>
          <h1 className="display h1">Conduce tu<br />próxima historia.</h1>
          <p className="lede">
            Una selección curada de vehículos premium, eléctricos y de ocasión certificados. Asesoramiento sin compromiso, financiación a medida y prueba de manejo en menos de 24h.
          </p>
          <div className="hero-ctas">
            <Link className="btn btn-primary btn-lg" href="/catalogo">
              Ver catálogo
              <IconArrowRight />
            </Link>
            <Link className="btn btn-ghost btn-lg" href="#contacto">
              <IconCalendar />
              Agendar visita
            </Link>
          </div>
        </div>
        <div className="hero-meta">
          <div>EST. 2008 · Madrid · Barcelona · Valencia · Sevilla</div>
          <div className="scroll-indicator">
            <div className="scroll-line" />
            <div>Scroll</div>
          </div>
        </div>
      </section>

      {/* TIPOS */}
      <section className="section" id="tipos">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="title">
                <div className="eyebrow"><span className="dot" />Encuentra por categoría</div>
                <h2 className="display h2">Cada conducción<br />tiene su forma.</h2>
              </div>
              <p className="sub">Desde la versatilidad de un SUV familiar hasta la pureza de un deportivo. Filtra por categoría y descubre la unidad que encaja con tu próxima etapa.</p>
            </div>
          </Reveal>

          <div className="type-grid">
            {TYPES.map((t) => {
              const count = VEHICLES.filter((v) => v.tipo === t).length;
              return (
                <Link key={t} className="type-card" href={`/catalogo?tipo=${t}`}>
                  <div className="top">
                    <div className="icon"><TipoIcon tipo={t} /></div>
                    <div className="count">{count} unid.</div>
                  </div>
                  <div>
                    <h3 className="name">{typeLabel(t)}</h3>
                  </div>
                  <div className="arrow"><IconArrowUpRight /></div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* DESTACADOS */}
      <section className="section" id="destacados" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="title">
                <div className="eyebrow"><span className="dot" />Selección del mes</div>
                <h2 className="display h2">Vehículos destacados.</h2>
              </div>
              <Link className="btn btn-ghost" href="/catalogo">
                Ver todos los vehículos
                <IconArrowRight />
              </Link>
            </div>
          </Reveal>

          <Reveal>
            <div className="vehicle-grid">
              {featured.map((v) => <VehicleCard key={v.id} v={v} />)}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SOBRE */}
      <section className="section" id="sobre">
        <div className="container">
          <div className="about">
            <Reveal>
              <div className="eyebrow"><span className="dot" />Sobre nosotros</div>
              <h2 className="display h2" style={{ marginTop: 12 }}>Dieciséis años<br />moviendo conductores.</h2>
              <p style={{ color: "var(--fg-muted)", fontSize: 17, maxWidth: 520, marginTop: 18 }}>
                Fundamos Vértice Motors en 2008 con una convicción clara: comprar un vehículo debería ser tan placentero como conducirlo. Hoy operamos cuatro sucursales con más de 800 unidades certificadas en stock.
              </p>
              <p style={{ color: "var(--fg-muted)", fontSize: 17, maxWidth: 520, marginTop: 14 }}>
                Trabajamos con todas las marcas, todos los segmentos y todos los presupuestos. Sin presión, sin trucos, con la asesoría técnica de un equipo formado en el sector.
              </p>

              <div className="stats">
                <div className="stat">
                  <div className="num"><Counter target={16} /><span className="plus">+</span></div>
                  <div className="lbl">Años en el mercado</div>
                </div>
                <div className="stat">
                  <div className="num"><Counter target={24800} /><span className="plus">+</span></div>
                  <div className="lbl">Vehículos entregados</div>
                </div>
                <div className="stat">
                  <div className="num"><Counter target={18500} /><span className="plus">+</span></div>
                  <div className="lbl">Clientes satisfechos</div>
                </div>
                <div className="stat">
                  <div className="num"><Counter target={4} /></div>
                  <div className="lbl">Sucursales activas</div>
                </div>
              </div>
            </Reveal>

            <Reveal className="about-media">
              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1400&q=85&auto=format&fit=crop"
                alt="Instalaciones del concesionario"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* UBICACIONES */}
      <section className="section" id="ubicaciones">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="title">
                <div className="eyebrow"><span className="dot" />Nuestras sucursales</div>
                <h2 className="display h2">Visítanos.</h2>
              </div>
              <p className="sub">Cuatro centros de exposición y servicio en las principales ciudades. Mismo estándar, mismo equipo formado, misma garantía.</p>
            </div>
          </Reveal>

          <Reveal>
            <div className="location-grid">
              {LOCATIONS.map((loc) => <LocationCard key={loc.id} loc={loc} />)}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACTO */}
      <section className="section" id="contacto">
        <div className="container">
          <Reveal>
            <div className="contact">
              <div>
                <div className="eyebrow"><span className="dot" />Cuéntanos qué buscas</div>
                <h2 className="display h3" style={{ marginTop: 14, marginBottom: 8 }}>Empieza por una conversación.</h2>
                <p className="muted" style={{ maxWidth: 480, marginBottom: 28 }}>
                  Déjanos tus datos y un asesor te contacta en menos de 2h hábiles para entender qué necesitas y proponerte opciones reales — sin algoritmos.
                </p>
                <ContactForm />
              </div>

              <div className="contact-side">
                <div>
                  <h4 className="display h4" style={{ margin: "0 0 14px" }}>O por canales directos.</h4>
                  <p className="muted" style={{ fontSize: "14.5px" }}>Síguenos para ver llegadas, ofertas y novedades antes de que toquen catálogo.</p>
                </div>

                <div className="socials">
                  <a className="social" href="#">
                    <IconWhatsapp style={{ color: "#25D366" }} />
                    <div><div className="lbl">WhatsApp</div><div className="sub">Respuesta inmediata</div></div>
                  </a>
                  <a className="social" href="#">
                    <IconInstagram style={{ color: "#E1306C" }} />
                    <div><div className="lbl">Instagram</div><div className="sub">@vertice.motors</div></div>
                  </a>
                  <a className="social" href="#">
                    <IconTiktok />
                    <div><div className="lbl">TikTok</div><div className="sub">@verticemotors</div></div>
                  </a>
                  <a className="social" href="#">
                    <IconYoutube style={{ color: "#FF0000" }} />
                    <div><div className="lbl">YouTube</div><div className="sub">Tests y reviews</div></div>
                  </a>
                  <a className="social" href="#">
                    <IconFacebook style={{ color: "#1877F2" }} />
                    <div><div className="lbl">Facebook</div><div className="sub">/verticemotors</div></div>
                  </a>
                  <a className="social" href="#">
                    <IconMail />
                    <div><div className="lbl">Email</div><div className="sub">hola@vertice.es</div></div>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
      <PromoModal />
    </>
  );
}
