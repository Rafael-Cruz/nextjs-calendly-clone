"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import Link from "next/link"

import { eventFormSchema } from "@/validation-schemas/events"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form"
import { Input } from "../ui/input"
import { Textarea } from "../ui/textarea"
import { Switch } from "../ui/switch"
import { Button } from "../ui/button"
import {
  createEvent,
  deleteEvent,
  updateEvent,
} from "@/server/functions/events"
import { isRedirectError } from "next/dist/client/components/redirect-error"
import DeleteEventDialog from "../dialogs/delete-event-dialog"
import { useTransition } from "react"

export default function EventForm({
  event,
}: {
  event?: {
    id: string
    name: string
    description?: string
    durationInMinutes: number
    isActive: boolean
  }
}) {
  const useFormResult = useForm({
    resolver: zodResolver(eventFormSchema),
    defaultValues: event
      ? { ...event }
      : {
          isActive: true,
          durationInMinutes: 30,
          name: "",
          description: "",
        },
  })

  const [isDeletePending, startDeleteTransition] = useTransition()

  const handleError = (error: any, messagePrefix: String) => {
    if (isRedirectError(error)) {
      throw error
    } else {
      console.error(error)
      useFormResult.setError("root", {
        message: `There was an error creating the event: ${
          (error as Error).message
        }`,
      })
    }
  }

  async function onSubmit(values: z.infer<typeof eventFormSchema>) {
    const serverFn = event ? updateEvent.bind(null, event.id) : createEvent
    try {
      await serverFn(values)
    } catch (error: any) {
      handleError(
        error,
        `There was an error ${event ? "editing" : "creating"} the event`
      )
    }
  }

  const handleDeleteEvent = async () => {
    startDeleteTransition(async () => {
      try {
        await deleteEvent(event!.id)
      } catch (e: any) {
        handleError(e, "There was an error deleting the event")
      }
    })
  }

  const buttonsDisabled =
    isDeletePending || useFormResult.formState.isSubmitting

  return (
    <Form {...useFormResult}>
      <form
        onSubmit={useFormResult.handleSubmit(onSubmit)}
        className="flex gap-6 flex-col"
      >
        {useFormResult.formState.errors.root && (
          <div className="text-destructive text-sm">
            {useFormResult.formState.errors.root.message}
          </div>
        )}

        <FormField
          control={useFormResult.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Event name</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormDescription>
                The name users will see when booking
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        ></FormField>

        <FormField
          control={useFormResult.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Event description</FormLabel>
              <FormControl>
                <Textarea className="resize-none h-32" {...field} />
              </FormControl>
              <FormDescription>
                Optional description of the event
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        ></FormField>

        <FormField
          control={useFormResult.control}
          name="isActive"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-center gap-2">
                <FormLabel>Active</FormLabel>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormMessage />
              </div>
              <FormDescription>
                Inactive events will not be visible for users to book
              </FormDescription>
            </FormItem>
          )}
        ></FormField>

        <div className="flex gap-2 justify-end">
          {event && (
            <DeleteEventDialog
              disabled={buttonsDisabled}
              onClick={handleDeleteEvent}
            />
          )}
          <Button
            disabled={buttonsDisabled}
            type="button"
            variant="outline"
            asChild={!buttonsDisabled}
          >
            {buttonsDisabled ? "Cancel" : <Link href="/events">Cancel</Link>}
          </Button>

          <Button disabled={buttonsDisabled} type="submit">
            Save
          </Button>
        </div>
      </form>
    </Form>
  )
}
