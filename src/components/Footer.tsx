import Link from "next/link";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link className="logo" href="/">
              <span className="logo-mark">V</span>
              <span>Vértice Motors</span>
            </Link>
            <p className="muted" style={{ fontSize: "13.5px", marginTop: 16, maxWidth: 320 }}>
              Concesionario oficial multimarca. Comprometidos con la transparencia, la calidad certificada y el servicio post-venta.
            </p>
          </div>
          <div>
            <h5>Explorar</h5>
            <ul>
              <li><Link href="/catalogo">Catálogo</Link></li>
              <li><Link href="/catalogo?tipo=electrico">Eléctricos</Link></li>
              <li><Link href="/catalogo?tipo=deportivo">Deportivos</Link></li>
              <li><Link href="/catalogo?tipo=moto">Motos</Link></li>
            </ul>
          </div>
          <div>
            <h5>Empresa</h5>
            <ul>
              <li><Link href="/#sobre">Sobre nosotros</Link></li>
              <li><Link href="/#ubicaciones">Sucursales</Link></li>
              <li><Link href="#">Trabaja con nosotros</Link></li>
              <li><Link href="/#contacto">Contacto</Link></li>
            </ul>
          </div>
          <div>
            <h5>Legal</h5>
            <ul>
              <li><Link href="#">Aviso legal</Link></li>
              <li><Link href="#">Privacidad</Link></li>
              <li><Link href="#">Cookies</Link></li>
              <li><Link href="#">Condiciones de venta</Link></li>
            </ul>
          </div>
        </div>
        <div className="bottom">
          <div>© 2026 Vértice Motors · Todos los derechos reservados</div>
          <div>Diseño & ingeniería</div>
        </div>
      </div>
    </footer>
  );
}

export function FooterMini() {
  return (
    <footer className="footer" style={{ padding: "32px 0" }}>
      <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <div className="mono" style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--fg-dim)" }}>
          © 2026 Vértice Motors · Todos los derechos reservados
        </div>
        <Link className="btn btn-ghost btn-sm" href="/">Volver al inicio</Link>
      </div>
    </footer>
  );
}
