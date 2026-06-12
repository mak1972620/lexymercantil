"use server"

import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { cases, documents, appointments } from "@/lib/db/schema"
import { and, desc, eq } from "drizzle-orm"
import { headers } from "next/headers"
import { revalidatePath } from "next/cache"

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error("Unauthorized")
  return session.user.id
}

// --- Expedientes -----------------------------------------------------------

export async function getCases() {
  const userId = await getUserId()
  return db.select().from(cases).where(eq(cases.userId, userId)).orderBy(desc(cases.createdAt))
}

export async function createCase(formData: FormData) {
  const userId = await getUserId()
  const title = String(formData.get("title") ?? "").trim()
  if (!title) return
  const area = String(formData.get("area") ?? "mercantil")
  const reference = String(formData.get("reference") ?? "").trim() || null
  const description = String(formData.get("description") ?? "").trim() || null

  await db.insert(cases).values({ userId, title, area, reference, description })
  revalidatePath("/portal")
  revalidatePath("/portal/expedientes")
}

export async function updateCaseStatus(id: number, status: string) {
  const userId = await getUserId()
  await db
    .update(cases)
    .set({ status, updatedAt: new Date() })
    .where(and(eq(cases.id, id), eq(cases.userId, userId)))
  revalidatePath("/portal")
  revalidatePath("/portal/expedientes")
}

export async function deleteCase(id: number) {
  const userId = await getUserId()
  await db.delete(cases).where(and(eq(cases.id, id), eq(cases.userId, userId)))
  revalidatePath("/portal")
  revalidatePath("/portal/expedientes")
}

// --- Documentos ------------------------------------------------------------

export async function getDocuments() {
  const userId = await getUserId()
  return db.select().from(documents).where(eq(documents.userId, userId)).orderBy(desc(documents.createdAt))
}

export async function createDocument(formData: FormData) {
  const userId = await getUserId()
  const name = String(formData.get("name") ?? "").trim()
  if (!name) return
  const type = String(formData.get("type") ?? "otro")
  await db.insert(documents).values({ userId, name, type })
  revalidatePath("/portal")
  revalidatePath("/portal/documentos")
}

export async function deleteDocument(id: number) {
  const userId = await getUserId()
  await db.delete(documents).where(and(eq(documents.id, id), eq(documents.userId, userId)))
  revalidatePath("/portal")
  revalidatePath("/portal/documentos")
}

// --- Citas -----------------------------------------------------------------

export async function getAppointments() {
  const userId = await getUserId()
  return db
    .select()
    .from(appointments)
    .where(eq(appointments.userId, userId))
    .orderBy(desc(appointments.scheduledAt))
}

export async function createAppointment(formData: FormData) {
  const userId = await getUserId()
  const title = String(formData.get("title") ?? "").trim()
  const scheduledAtRaw = String(formData.get("scheduledAt") ?? "")
  if (!title || !scheduledAtRaw) return
  const mode = String(formData.get("mode") ?? "video")
  const notes = String(formData.get("notes") ?? "").trim() || null
  await db.insert(appointments).values({
    userId,
    title,
    mode,
    notes,
    scheduledAt: new Date(scheduledAtRaw),
  })
  revalidatePath("/portal")
  revalidatePath("/portal/citas")
}

export async function deleteAppointment(id: number) {
  const userId = await getUserId()
  await db.delete(appointments).where(and(eq(appointments.id, id), eq(appointments.userId, userId)))
  revalidatePath("/portal")
  revalidatePath("/portal/citas")
}
