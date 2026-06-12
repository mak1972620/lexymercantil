"use client"

import { useTransition } from "react"
import { Trash2 } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"

export function DeleteButton({
  id,
  action,
  label = "Eliminar",
}: {
  id: number
  action: (id: number) => Promise<void>
  label?: string
}) {
  const [pending, startTransition] = useTransition()

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={label}
      disabled={pending}
      onClick={() =>
        startTransition(async () => {
          await action(id)
          toast.success("Elemento eliminado.")
        })
      }
      className="h-8 w-8 text-muted-foreground hover:text-destructive"
    >
      <Trash2 className="h-4 w-4" />
    </Button>
  )
}
