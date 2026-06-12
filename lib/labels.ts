export const AREAS: Record<string, string> = {
  mercantil: "Mercantil",
  corporativo: "Corporativo",
  societario: "Societario",
  contratos: "Contratos",
  litigio: "Litigio",
  compliance: "Compliance",
}

export const CASE_STATUS: Record<string, string> = {
  abierto: "Abierto",
  en_proceso: "En proceso",
  en_espera: "En espera",
  cerrado: "Cerrado",
}

export const DOC_TYPES: Record<string, string> = {
  contrato: "Contrato",
  escritura: "Escritura",
  demanda: "Demanda",
  factura: "Factura",
  otro: "Otro",
}

export const APPOINTMENT_MODES: Record<string, string> = {
  presencial: "Presencial",
  video: "Videollamada",
  telefonica: "Telefónica",
}

export function statusBadgeClass(status: string): string {
  switch (status) {
    case "abierto":
      return "bg-accent/15 text-accent-foreground border-accent/30"
    case "en_proceso":
      return "bg-primary/10 text-primary border-primary/20"
    case "en_espera":
      return "bg-muted text-muted-foreground border-border"
    case "cerrado":
      return "bg-secondary text-secondary-foreground border-border"
    default:
      return "bg-muted text-muted-foreground border-border"
  }
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

export function formatDateTime(date: Date | string): string {
  return new Date(date).toLocaleString("es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}
