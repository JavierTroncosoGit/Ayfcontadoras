import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-secondary/10 py-12 text-secondary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-8">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <Link href="/" className="text-2xl font-bold tracking-tight text-primary mb-4">
              AYF<span className="text-foreground">CONTADORAS</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm">
              Tu aliado estratégico. Expertas en auditoría y coaching financiero en Santiago de Chile, proyectando el crecimiento de tu negocio.
            </p>
          </div>
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="font-semibold text-foreground mb-4">Servicios Inmediatos</h4>
            <ul className="space-y-2 text-sm text-muted-foreground w-full">
              <li><a href="#beneficios" className="hover:text-primary transition-colors">Beneficios</a></li>
              <li><a href="#planes" className="hover:text-primary transition-colors">Planes</a></li>
              <li><a href="#proceso" className="hover:text-primary transition-colors">Cómo funciona</a></li>
            </ul>
          </div>
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="font-semibold text-foreground mb-4">Contacto</h4>
            <ul className="space-y-2 text-sm text-muted-foreground w-full">
              <li>Santiago de Chile</li>
              <li>+56 9 2634 1222</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center text-center">
          <p className="mb-4 md:mb-0 text-sm font-medium">© {new Date().getFullYear()} AYFCONTADORAS. Todos los derechos reservados.</p>
          <p className="text-xs text-muted-foreground">
            Desarrollado integralmente respaldado por <a href="https://darw.cl" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground font-bold transition-colors">DARW</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
