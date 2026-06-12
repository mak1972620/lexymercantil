"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { authClient } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Scale } from "lucide-react"

export function AuthForm({ mode }: { mode: "sign-in" | "sign-up" }) {
  const router = useRouter()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const isSignUp = mode === "sign-up"

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const { error } = isSignUp
      ? await authClient.signUp.email({ email, password, name })
      : await authClient.signIn.email({ email, password })

    setLoading(false)

    if (error) {
      setError(traducirError(error.message))
      return
    }

    router.push("/portal")
    router.refresh()
  }

  return (
    <main className="min-h-svh grid lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden lg:flex flex-col justify-between bg-primary p-12 text-primary-foreground">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-accent text-accent-foreground">
            <Scale className="h-5 w-5" />
          </span>
          <span className="font-serif text-xl font-semibold tracking-tight">LexyMercantil</span>
        </Link>

        <div className="max-w-md">
          <h2 className="font-serif text-3xl leading-tight text-balance">
            Asesoría jurídica mercantil con la confianza que su empresa merece.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">
            Acceda a su portal privado para consultar expedientes, documentos y citas con su equipo legal en
            cualquier momento.
          </p>
        </div>

        <p className="text-xs text-primary-foreground/50">
          {"\u00A9"} {new Date().getFullYear()} LexyMercantil. Todos los derechos reservados.
        </p>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm">
          <Link href="/" className="mb-8 flex items-center gap-2.5 lg:hidden">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Scale className="h-5 w-5" />
            </span>
            <span className="font-serif text-xl font-semibold tracking-tight">LexyMercantil</span>
          </Link>

          <div className="mb-6">
            <h1 className="font-serif text-2xl font-semibold tracking-tight text-foreground">
              {isSignUp ? "Cree su cuenta" : "Bienvenido de nuevo"}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {isSignUp
                ? "Regístrese para acceder a su portal de cliente."
                : "Inicie sesión para continuar con su portal."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {isSignUp && (
              <div className="flex flex-col gap-2">
                <Label htmlFor="name">Nombre completo</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  autoComplete="name"
                  placeholder="María González"
                />
              </div>
            )}
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">Correo electrónico</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                placeholder="usted@empresa.com"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                autoComplete={isSignUp ? "new-password" : "current-password"}
                placeholder={isSignUp ? "Mínimo 8 caracteres" : "••••••••"}
              />
            </div>

            {error && (
              <p className="text-sm text-destructive" role="alert">
                {error}
              </p>
            )}

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Procesando..." : isSignUp ? "Crear cuenta" : "Iniciar sesión"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {isSignUp ? "¿Ya tiene una cuenta? " : "¿Aún no tiene cuenta? "}
            <Link
              href={isSignUp ? "/sign-in" : "/sign-up"}
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              {isSignUp ? "Iniciar sesión" : "Regístrese"}
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}

function traducirError(message?: string): string {
  if (!message) return "Algo salió mal. Inténtelo de nuevo."
  const m = message.toLowerCase()
  if (m.includes("invalid") && m.includes("password")) return "Correo o contraseña incorrectos."
  if (m.includes("invalid email")) return "El correo electrónico no es válido."
  if (m.includes("already") || m.includes("exists")) return "Ya existe una cuenta con este correo."
  if (m.includes("password")) return "La contraseña debe tener al menos 8 caracteres."
  return message
}
