import Link from "next/link"
import Image from "next/image"
import {
  Scale,
  Building2,
  FileSignature,
  Landmark,
  Gavel,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SiteHeader } from "@/components/site-header"

const servicios = [
  {
    icon: Building2,
    title: "Derecho Corporativo",
    description:
      "Constitución de sociedades, gobierno corporativo, fusiones y adquisiciones, y reestructuraciones empresariales.",
  },
  {
    icon: FileSignature,
    title: "Contratos Mercantiles",
    description:
      "Redacción, revisión y negociación de contratos comerciales que protegen los intereses de su empresa.",
  },
  {
    icon: Landmark,
    title: "Derecho Societario",
    description:
      "Asesoría a juntas y consejos, pactos de socios, ampliaciones de capital y operaciones societarias.",
  },
  {
    icon: Gavel,
    title: "Litigio Mercantil",
    description:
      "Representación en conflictos comerciales, concursales y arbitrajes con una estrategia procesal sólida.",
  },
  {
    icon: ShieldCheck,
    title: "Cumplimiento Normativo",
    description:
      "Programas de compliance, protección de datos y prevención de riesgos legales para su organización.",
  },
  {
    icon: Scale,
    title: "Asesoría Continua",
    description:
      "Acompañamiento legal permanente como su departamento jurídico externo de confianza.",
  },
]

const proceso = [
  {
    step: "01",
    title: "Diagnóstico inicial",
    description: "Analizamos su situación y objetivos en una primera consulta sin compromiso.",
  },
  {
    step: "02",
    title: "Estrategia a medida",
    description: "Diseñamos un plan jurídico claro, con plazos y costes definidos desde el inicio.",
  },
  {
    step: "03",
    title: "Ejecución",
    description: "Su equipo legal asignado ejecuta cada gestión con rigor y comunicación constante.",
  },
  {
    step: "04",
    title: "Seguimiento en su portal",
    description: "Consulte expedientes, documentos y citas en tiempo real desde su acceso privado.",
  },
]

export default function HomePage() {
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Despacho especializado en derecho mercantil
              </span>
              <h1 className="mt-6 font-serif text-4xl font-semibold leading-tight tracking-tight text-foreground text-balance sm:text-5xl lg:text-6xl">
                Soluciones legales para hacer crecer su empresa.
              </h1>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground text-pretty">
                Asesoría jurídica mercantil y corporativa con visión estratégica. Acompañamos a empresas y
                emprendedores en cada decisión clave.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/sign-up">
                    Acceder al portal
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="#servicios">Ver servicios</Link>
                </Button>
              </div>

              <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-8">
                <div>
                  <dt className="font-serif text-3xl font-semibold text-foreground">+15</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">Años de experiencia</dd>
                </div>
                <div>
                  <dt className="font-serif text-3xl font-semibold text-foreground">+400</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">Empresas asesoradas</dd>
                </div>
                <div>
                  <dt className="font-serif text-3xl font-semibold text-foreground">98%</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">Clientes satisfechos</dd>
                </div>
              </dl>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-xl border border-border shadow-2xl">
                <Image
                  src="/images/hero-office.png"
                  alt="Despacho de abogados moderno de LexyMercantil"
                  width={720}
                  height={560}
                  className="h-full w-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Servicios */}
        <section id="servicios" className="border-t border-border bg-secondary/40">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl font-semibold tracking-tight text-foreground text-balance sm:text-4xl">
                Áreas de práctica
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
                Cobertura legal integral en todas las dimensiones mercantiles y corporativas de su negocio.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {servicios.map((s) => (
                <Card key={s.title} className="border-border bg-card p-6 transition-shadow hover:shadow-md">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-serif text-lg font-semibold text-card-foreground">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Proceso */}
        <section id="proceso">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl font-semibold tracking-tight text-foreground text-balance sm:text-4xl">
                Cómo trabajamos
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
                Un método transparente que mantiene a su empresa informada en cada etapa.
              </p>
            </div>

            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {proceso.map((p) => (
                <div key={p.step}>
                  <span className="font-serif text-3xl font-semibold text-accent">{p.step}</span>
                  <h3 className="mt-3 font-serif text-lg font-semibold text-foreground">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Equipo / despacho */}
        <section id="equipo" className="border-t border-border bg-secondary/40">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
            <div>
              <h2 className="font-serif text-3xl font-semibold tracking-tight text-foreground text-balance sm:text-4xl">
                Un despacho cercano, riguroso y orientado a resultados.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
                En LexyMercantil combinamos la solidez técnica de un gran bufete con la atención personalizada
                que su empresa necesita.
              </p>
              <ul className="mt-8 flex flex-col gap-4">
                {[
                  "Equipo legal asignado y un único interlocutor para su empresa.",
                  "Honorarios transparentes y presupuestados de antemano.",
                  "Portal privado para seguir cada expediente en tiempo real.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <span className="text-sm leading-relaxed text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Card className="border-border bg-primary p-8 text-primary-foreground sm:p-10">
              <h3 className="font-serif text-2xl font-semibold text-balance">
                ¿Listo para dar el siguiente paso?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/70">
                Cree su cuenta de cliente y acceda a su portal jurídico privado, o inicie sesión si ya es cliente.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <Button asChild size="lg" variant="secondary">
                  <Link href="/sign-up">
                    Crear cuenta de cliente
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/20 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                >
                  <Link href="/sign-in">Ya soy cliente</Link>
                </Button>
              </div>
            </Card>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Scale className="h-4 w-4" />
            </span>
            <span className="font-serif text-base font-semibold text-foreground">LexyMercantil</span>
          </div>
          <p className="text-xs text-muted-foreground">
            {"\u00A9"} {new Date().getFullYear()} LexyMercantil. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}
