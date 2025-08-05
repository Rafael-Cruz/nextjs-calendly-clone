import EventCard from "@/components/cards/event-card"
import { Button } from "@/components/ui/button"
import { getEvents } from "@/server/functions/events"
import { auth } from "@clerk/nextjs/server"
import { CalendarPlus, CalendarRange } from "lucide-react"
import Link from "next/link"

export default async function EventsPage() {
  const { userId, redirectToSignIn } = await auth()

  if (!userId) {
    redirectToSignIn()
  }

  const events = await getEvents(userId!)

  return (
    <section className="flex flex-col items-center gap-16 animate-fade-in">
      <div className="flex gap-4 items-baseline">
        <h1 className="text-4xl xl:text-5xl font-black mb-6">Events</h1>
        <Button className="text-xl py-6 duration-500" asChild>
          <Link href="/events/new">
            <CalendarPlus className="size-7" />
            Create event
          </Link>
        </Button>
      </div>

      {events.length > 0 ? (
        <div className="grid gap-4 p-10 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {events.map((event) => (
            <EventCard key={event.id} {...event} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4">
          <CalendarRange className="size-16 mx-auto text-black" />
          You do not have any events yet. Create your first event to get
          started!
          <Button className="text-xl py-6 duration-500" asChild>
            <Link href="/events/new">
              <CalendarPlus className="mr-4 size-7" /> New Event
            </Link>
          </Button>
        </div>
      )}
    </section>
  )
}
