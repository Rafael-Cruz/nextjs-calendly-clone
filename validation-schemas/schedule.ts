import * as z from "zod"

import { DAYS_OF_WEEK_IN_ORDER } from "@/constants"
import { formattedTimeToFloat } from "@/lib/utils"

const TIME_REGEX = /^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/
const TIME_REGEX_MSG = "Time must be in the format HH:MM"

export const scheduleFormSchema = z.object({
  timezone: z.string().min(1, "Required"),
  availabilities: z
    .array(
      z.object({
        dayOfWeek: z.enum(DAYS_OF_WEEK_IN_ORDER),
        startTime: z.string().regex(TIME_REGEX, TIME_REGEX_MSG),
        endTime: z.string().regex(TIME_REGEX, TIME_REGEX_MSG),
      })
    )
    .superRefine((availabilities, ctx) => {
      availabilities.forEach((availability, index) => {
        const overlaps = availabilities.some((a, i) => {
          return (
            i !== index &&
            a.dayOfWeek === availability.dayOfWeek &&
            formattedTimeToFloat(a.startTime) <
              formattedTimeToFloat(availability.endTime) &&
            formattedTimeToFloat(a.endTime) >
              formattedTimeToFloat(availability.startTime)
          )
        })

        if (overlaps) {
          ctx.addIssue({
            code: "custom", //todo: configure a proper validation code
            message: "Availability overlaps with another",
            path: [index, "startTime"],
          })
        }

        if (
          formattedTimeToFloat(availability.startTime) >=
          formattedTimeToFloat(availability.endTime)
        ) {
          ctx.addIssue({
            code: "custom", //todo: configure a proper validation code
            message: "End time must be after start time",
            path: [index, "endTime"],
          })
        }
      })
    }),
})
