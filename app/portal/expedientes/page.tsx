import { getCases, deleteCase } from "@/app/actions/portal"
import { AREAS, CASE_STATUS, statusBadgeClass, formatDate } from "@/lib/labels"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { NewCaseDialog } from "@/components/new-case-dialog"
import { DeleteButton } from "@/components/delete-button"
import { FolderOpen } from "lucide-react"

export default async function ExpedientesPage() {
  const cases = await getCases()

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Expedientes
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Todos los asuntos legales de su empresa en un solo lugar.
          </p>
        </div>
        <NewCaseDialog />
      </div>

      {cases.length === 0 ? (
        <Card className="flex flex-col items-center gap-3 border-dashed border-border bg-card py-16 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-muted-foreground">
            <FolderOpen className="h-6 w-6" />
          </span>
          <div>
            <p className="font-medium text-foreground">No hay expedientes todavía</p>
            <p className="mt-1 text-sm text-muted-foreground">Cree su primer expediente para empezar a trabajar.</p>
          </div>
        </Card>
      ) : (
        <div className="flex flex-col gap-3">
          {cases.map((c) => (
            <Card key={c.id} className="flex items-start justify-between gap-4 border-border bg-card p-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-serif text-base font-semibold text-card-foreground">{c.title}</h3>
                  <Badge variant="outline" className={statusBadgeClass(c.status)}>
                    {CASE_STATUS[c.status] ?? c.status}
                  </Badge>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {AREAS[c.area] ?? c.area}
                  {c.reference ? ` \u00B7 Ref. ${c.reference}` : ""} {"\u00B7"} Abierto el {formatDate(c.createdAt)}
                </p>
                {c.description && (
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.description}</p>
                )}
              </div>
              <DeleteButton id={c.id} action={deleteCase} label="Eliminar expediente" />
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
