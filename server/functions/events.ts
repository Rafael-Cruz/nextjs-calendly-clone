"use server"

import * as z from "zod"
import { auth } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"

import { eventFormSchema } from "@/validation-schemas/events"
import { db } from "@/db/db"
import { EventRow, EventTable } from "@/db/schema_postgres"
import { and, eq } from "drizzle-orm"

export async function createEvent(
  unsafeData: z.infer<typeof eventFormSchema>
): Promise<void> {
  try {
    const { userId } = await auth()

    if (!userId) {
      throw new Error("User not authenticated")
    }

    const { success, data } = eventFormSchema.safeParse(unsafeData)

    if (!success) {
      throw new Error("Invalid event data")
    }

    console.log({ data, userId })

    await db.insert(EventTable).values({ ...data, clerkUserId: userId })
  } catch (error) {
    console.log(error)
    throw error
  }

  revalidatePath("/events")
  redirect("/events")
}

export async function updateEvent(
  eventId: string,
  unsafeData: z.infer<typeof eventFormSchema>
): Promise<void> {
  try {
    const { userId } = await auth()

    if (!userId) {
      throw new Error("User not authenticated")
    }

    const { success, data } = eventFormSchema.safeParse(unsafeData)

    if (!success) {
      throw new Error("Invalid event data")
    }

    console.log({ data, userId })

    const { rowCount } = await db
      .update(EventTable)
      .set({ ...data })
      .where(
        and(eq(EventTable.id, eventId), eq(EventTable.clerkUserId, userId))
      )

    console.log({ rowCount })

    if (rowCount === 0) {
      throw new Error(
        "Event not found or user not authorized to update this event."
      )
    }
  } catch (error) {
    console.log(error)
    throw error
  }

  revalidatePath("/events")
  redirect("/events")
}

export async function deleteEvent(eventId: string) {
  try {
    const { userId } = await auth()

    if (!userId) {
      throw new Error("User not authenticated")
    }

    const { rowCount } = await db
      .delete(EventTable)
      .where(
        and(eq(EventTable.id, eventId), eq(EventTable.clerkUserId, userId))
      )

    console.log({ rowCount })

    if (rowCount === 0) {
      throw new Error(
        "Event not found or user not authorized to delete this event."
      )
    }
  } catch (error) {
    console.log(error)
    throw error
  }

  revalidatePath("/events")
  redirect("/events")
}

export async function getEvents(userId: string): Promise<EventRow[]> {
  const events = await db.query.EventTable.findMany({
    where: ({ clerkUserId: userIdCol }, { eq }) => eq(userIdCol, userId),
    orderBy: ({ name }, { asc, sql }) => asc(sql`lower(${name})`),
  })

  return events
}

export async function getEvent(
  userId: string,
  eventId: string
): Promise<EventRow | undefined> {
  const event = await db.query.EventTable.findFirst({
    where: ({ clerkUserId, id }, { and, eq }) =>
      and(eq(clerkUserId, userId), eq(id, eventId)),
  })

  return event ?? undefined
}

export type PublicEvent = Omit<EventRow, "isActive"> & { isActive: true }

export async function getPublicEvents(
  clerkUserId: string
): Promise<PublicEvent[]> {
  await new Promise<void>((resolve, reject) => {
    setTimeout(() => {
      resolve()
    }, 2000)
  })

  const events = await db.query.EventTable.findMany({
    where: ({ clerkUserId: userIdCol, isActive }, { eq, and }) =>
      and(eq(userIdCol, clerkUserId), eq(isActive, true)),
    orderBy: ({ name }, { asc, sql }) => asc(sql`lower(${name})`),
  })

  return events as PublicEvent[]
}
