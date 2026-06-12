import { getDocuments, deleteDocument } from "@/app/actions/portal"
import { DOC_TYPES, formatDate } from "@/lib/labels"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { NewDocumentDialog } from "@/components/new-document-dialog"
import { DeleteButton } from "@/components/delete-button"
import { FileText } from "lucide-react"

export default async function DocumentosPage() {
  const documents = await getDocuments()

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Documentos
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Contratos, escrituras y documentación de sus expedientes.
          </p>
        </div>
        <NewDocumentDialog />
      </div>

      {documents.length === 0 ? (
        <Card className="flex flex-col items-center gap-3 border-dashed border-border bg-card py-16 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-muted-foreground">
            <FileText className="h-6 w-6" />
          </span>
          <div>
            <p className="font-medium text-foreground">No hay documentos todavía</p>
            <p className="mt-1 text-sm text-muted-foreground">Añada su primer documento para tenerlo a mano.</p>
          </div>
        </Card>
      ) : (
        <div className="flex flex-col gap-2">
          {documents.map((d) => (
            <Card key={d.id} className="flex items-center justify-between gap-4 border-border bg-card p-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-secondary text-foreground">
                  <FileText className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{d.name}</p>
                  <p className="text-xs text-muted-foreground">Añadido el {formatDate(d.createdAt)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{DOC_TYPES[d.type] ?? d.type}</Badge>
                <DeleteButton id={d.id} action={deleteDocument} label="Eliminar documento" />
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
