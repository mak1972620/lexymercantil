import Link from "next/link"
import { Scale } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Scale className="h-5 w-5" />
          </span>
          <span className="font-serif text-lg font-semibold tracking-tight text-foreground">LexyMercantil</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegación principal">
          <Link href="#servicios" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Servicios
          </Link>
          <Link href="#proceso" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Cómo trabajamos
          </Link>
          <Link href="#equipo" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Despacho
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm">
            <Link href="/sign-in">Iniciar sesión</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/sign-up">Acceso clientes</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
