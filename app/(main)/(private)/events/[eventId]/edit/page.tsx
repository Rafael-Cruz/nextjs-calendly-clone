import { auth } from "@clerk/nextjs/server"

import EventForm from "@/components/forms/event-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getEvent } from "@/server/functions/events"
import { notFound } from "next/navigation"

export default async function EditEventPage({
  params,
}: {
  params: Promise<{ eventId: string }>
}) {
  const { userId, redirectToSignIn } = await auth()

  if (!userId) {
    redirectToSignIn()
  }

  const { eventId } = await params
  const event = await getEvent(userId!, eventId)

  if (!event) {
    notFound()
  }

  return (
    <Card className="max-w-md mx-auto bg-white">
      <CardHeader>
        <CardTitle>Edit event</CardTitle>
      </CardHeader>
      <CardContent>
        <EventForm
          event={{ ...event, description: event.description || undefined }}
        />
      </CardContent>
    </Card>
  )
}
