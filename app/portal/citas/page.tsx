import { getAppointments, deleteAppointment } from "@/app/actions/portal"
import { APPOINTMENT_MODES, formatDateTime } from "@/lib/labels"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { NewAppointmentDialog } from "@/components/new-appointment-dialog"
import { DeleteButton } from "@/components/delete-button"
import { CalendarDays, Video, Phone, MapPin } from "lucide-react"

const modeIcon: Record<string, typeof Video> = {
  video: Video,
  telefonica: Phone,
  presencial: MapPin,
}

export default async function CitasPage() {
  const appointments = await getAppointments()
  const now = new Date()
  const upcoming = appointments.filter((a) => new Date(a.scheduledAt) >= now)
  const past = appointments.filter((a) => new Date(a.scheduledAt) < now)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">Citas</h1>
          <p className="mt-1 text-sm text-muted-foreground">Reuniones con su equipo legal.</p>
        </div>
        <NewAppointmentDialog />
      </div>

      {appointments.length === 0 ? (
        <Card className="flex flex-col items-center gap-3 border-dashed border-border bg-card py-16 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-muted-foreground">
            <CalendarDays className="h-6 w-6" />
          </span>
          <div>
            <p className="font-medium text-foreground">No tiene citas programadas</p>
            <p className="mt-1 text-sm text-muted-foreground">Solicite una reunión con su equipo legal.</p>
          </div>
        </Card>
      ) : (
        <div className="flex flex-col gap-6">
          {upcoming.length > 0 && (
            <section className="flex flex-col gap-2">
              <h2 className="text-sm font-medium text-muted-foreground">Próximas</h2>
              {upcoming
                .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime())
                .map((a) => (
                  <AppointmentRow key={a.id} appt={a} />
                ))}
            </section>
          )}
          {past.length > 0 && (
            <section className="flex flex-col gap-2">
              <h2 className="text-sm font-medium text-muted-foreground">Anteriores</h2>
              {past.map((a) => (
                <AppointmentRow key={a.id} appt={a} muted />
              ))}
            </section>
          )}
        </div>
      )}
    </div>
  )
}

function AppointmentRow({
  appt,
  muted = false,
}: {
  appt: Awaited<ReturnType<typeof getAppointments>>[number]
  muted?: boolean
}) {
  const Icon = modeIcon[appt.mode] ?? CalendarDays
  return (
    <Card className={`flex items-start justify-between gap-4 border-border bg-card p-5 ${muted ? "opacity-70" : ""}`}>
      <div className="flex min-w-0 items-start gap-3">
        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-secondary text-foreground">
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-medium text-foreground">{appt.title}</h3>
            <Badge variant="secondary">{APPOINTMENT_MODES[appt.mode] ?? appt.mode}</Badge>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">{formatDateTime(appt.scheduledAt)}</p>
          {appt.notes && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{appt.notes}</p>}
        </div>
      </div>
      <DeleteButton id={appt.id} action={deleteAppointment} label="Eliminar cita" />
    </Card>
  )
}
