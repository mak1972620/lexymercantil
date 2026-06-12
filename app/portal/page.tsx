import Link from "next/link"
import { headers } from "next/headers"
import { auth } from "@/lib/auth"
import { getCases, getDocuments, getAppointments } from "@/app/actions/portal"
import { AREAS, CASE_STATUS, statusBadgeClass, formatDate, formatDateTime, APPOINTMENT_MODES } from "@/lib/labels"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FolderOpen, FileText, CalendarDays, ArrowRight, Clock } from "lucide-react"
import { NewCaseDialog } from "@/components/new-case-dialog"

export default async function PortalHomePage() {
  const session = await auth.api.getSession({ headers: await headers() })
  const firstName = session?.user.name.split(" ")[0] ?? ""

  const [cases, documents, appointments] = await Promise.all([getCases(), getDocuments(), getAppointments()])

  const openCases = cases.filter((c) => c.status !== "cerrado").length
  const now = new Date()
  const upcoming = appointments
    .filter((a) => new Date(a.scheduledAt) >= now)
    .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime())

  const stats = [
    { label: "Expedientes activos", value: openCases, icon: FolderOpen, href: "/portal/expedientes" },
    { label: "Documentos", value: documents.length, icon: FileText, href: "/portal/documentos" },
    { label: "Próximas citas", value: upcoming.length, icon: CalendarDays, href: "/portal/citas" },
  ]

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Hola, {firstName}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Este es el resumen de la actividad legal de su empresa.
          </p>
        </div>
        <NewCaseDialog />
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <Link key={s.label} href={s.href}>
            <Card className="flex items-center justify-between border-border bg-card p-5 transition-shadow hover:shadow-md">
              <div>
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <p className="mt-1 font-serif text-3xl font-semibold text-card-foreground">{s.value}</p>
              </div>
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary text-foreground">
                <s.icon className="h-5 w-5" />
              </span>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent cases */}
        <Card className="border-border bg-card p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg font-semibold text-card-foreground">Expedientes recientes</h2>
            <Button asChild variant="ghost" size="sm">
              <Link href="/portal/expedientes">
                Ver todos
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="mt-4 flex flex-col gap-3">
            {cases.length === 0 && (
              <p className="py-8 text-center text-sm text-muted-foreground">
                Aún no tiene expedientes. Cree el primero para comenzar.
              </p>
            )}
            {cases.slice(0, 4).map((c) => (
              <div key={c.id} className="flex items-center justify-between gap-3 border-b border-border pb-3 last:border-0 last:pb-0">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{c.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {AREAS[c.area] ?? c.area} {"\u00B7"} {formatDate(c.createdAt)}
                  </p>
                </div>
                <Badge variant="outline" className={statusBadgeClass(c.status)}>
                  {CASE_STATUS[c.status] ?? c.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* Upcoming appointments */}
        <Card className="border-border bg-card p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg font-semibold text-card-foreground">Próximas citas</h2>
            <Button asChild variant="ghost" size="sm">
              <Link href="/portal/citas">
                Ver todas
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="mt-4 flex flex-col gap-3">
            {upcoming.length === 0 && (
              <p className="py-8 text-center text-sm text-muted-foreground">No tiene citas programadas.</p>
            )}
            {upcoming.slice(0, 4).map((a) => (
              <div key={a.id} className="flex items-start gap-3 border-b border-border pb-3 last:border-0 last:pb-0">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-secondary text-foreground">
                  <Clock className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{a.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDateTime(a.scheduledAt)} {"\u00B7"} {APPOINTMENT_MODES[a.mode] ?? a.mode}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
