import * as z from "zod"

const MINUTES_IN_HOUR = 60
const MAX_DURATION_HOURS = 12

export const eventFormSchema = z.object({
  name: z.string().min(1, "Required"),
  description: z.string().optional(),
  isActive: z.boolean(),
  durationInMinutes: z.coerce
    .number()
    .int()
    .positive("Duration must be greater than 0")
    .max(
      MAX_DURATION_HOURS * MINUTES_IN_HOUR,
      "Duration must be less than 12 hours"
    ),
})
