"use server"

import z from "zod"
import { revalidatePath } from "next/cache"
import { auth } from "@clerk/nextjs/server"
import { type BatchItem } from "drizzle-orm/batch"
import { eq } from "drizzle-orm"

import { db } from "@/db/db"
import { scheduleFormSchema } from "@/validation-schemas/schedule"
import { ScheduleAvailabilityTable, ScheduleTable } from "@/db/schema_postgres"

type ScheduleRow = typeof ScheduleTable.$inferSelect
type AvailabilityRow = typeof ScheduleAvailabilityTable.$inferSelect

export type FullSchedule = ScheduleRow & {
  availabilities: AvailabilityRow[]
}

export async function getSchedule(userId: string): Promise<FullSchedule> {
  const schedule = await db.query.ScheduleTable.findFirst({
    where: ({ clerkUserId }, { eq }) => eq(clerkUserId, userId),
    with: {
      availabilities: true,
    },
  })

  return schedule as FullSchedule
}

export async function saveSchedule(
  unsafeData: z.infer<typeof scheduleFormSchema>
) {
  try {
    const { userId } = await auth()

    if (!userId) {
      throw new Error("User not authenticated")
    }

    const { success, data } = scheduleFormSchema.safeParse(unsafeData)

    if (!success) {
      throw new Error("Invalid schedule data.")
    }

    const { availabilities, ...scheduleData } = data

    const [{ id: scheduleId }] = await db
      .insert(ScheduleTable)
      .values({ ...scheduleData, clerkUserId: userId })
      .onConflictDoUpdate({
        target: ScheduleTable.clerkUserId,
        set: scheduleData,
      })
      .returning({ id: ScheduleTable.id })

    const statements: [BatchItem<"pg">] = [
      db
        .delete(ScheduleAvailabilityTable)
        .where(eq(ScheduleAvailabilityTable.scheduleId, scheduleId)),
    ]

    if (availabilities.length > 0) {
      statements.push(
        db.insert(ScheduleAvailabilityTable).values(
          availabilities.map((availability) => ({
            ...availability,
            scheduleId,
          }))
        )
      )
    }

    await db.batch(statements)
  } catch (error: any) {
    throw new Error(`Failed to save schedule: ${error.message || error}`)
  } finally {
    revalidatePath("/schedule")
  }
}
