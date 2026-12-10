import Link from 'next/link';
import { useRouter } from 'next/router';
import Head from 'next/head';
export default function Layout({ children }) {
  const { pathname } = useRouter();
  return <div className="portfolio-shell"><Head><title>Max Escalante · Desarrollador</title><meta name="description" content="Portafolio de Max Escalante. Desarrollo web, aplicaciones y experiencias interactivas." /></Head><a className="skip-link" href="#contenido">Saltar al contenido</a><header className="site-header wrap"><Link href="/" className="wordmark" aria-label="Max Escalante, inicio">max<span>.</span></Link><nav aria-label="Navegación principal">{[['/', 'Inicio'], ['/work', 'Proyectos'], ['/about', 'Sobre mí'], ['/contact', 'Contacto']].map(([href, title]) => <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>{title}</Link>)}</nav><span className="header-note">DESARROLLO & CREATIVIDAD</span></header><main id="contenido">{children}</main><footer className="site-footer wrap"><Link href="/" className="wordmark">max<span>.</span></Link><span>Hecho con curiosidad. Construido con código.</span><a href="#contenido">Volver arriba ↑</a></footer></div>;
}
