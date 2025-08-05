import Link from "next/link"

import { cn } from "@/lib/utils"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { formatEventDescription } from "@/lib/formatters"
import { Button } from "@/components/ui/button"
import { CopyEventLinkButton } from "@/components/copy-event-link-button"

type EventCardProps = {
  id: string
  isActive: boolean
  name: string
  description: string | null
  durationInMinutes: number
  clerkUserId: string
}

export default function EventCard({
  id,
  isActive,
  name,
  description,
  durationInMinutes,
  clerkUserId,
}: EventCardProps) {
  return (
    <Card
      className={cn(
        "flex flex-col border-1 shadow-2xl transition delay-150 duration-300 ease-in-out",
        !isActive && "bg-accent border-accent"
      )}
    >
      {/* Card header with title and formatted duration */}
      <CardHeader className={cn(!isActive && "opacity-50")}>
        <CardTitle>{name}</CardTitle>
        <CardDescription>
          {formatEventDescription(durationInMinutes)}
        </CardDescription>
      </CardHeader>

      {/* Show event description if available */}
      {description != null && (
        <CardContent className={cn(!isActive && "opacity-50")}>
          {description}
        </CardContent>
      )}

      <CardFooter className="flex justify-end gap-2 mt-auto">
        {isActive && (
          <CopyEventLinkButton
            variant="outline"
            eventId={id}
            clerkUserId={clerkUserId}
          />
        )}

        <Button
          className="cursor-pointer hover:scale-105 bg-blue-400 hover:bg-blue-600"
          asChild
        >
          <Link href={`/events/${id}/edit`}>Edit</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
