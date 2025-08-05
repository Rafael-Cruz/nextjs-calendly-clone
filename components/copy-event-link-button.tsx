"use client"
// Marks this file for client-side rendering (required for hooks like useState)

import { useState } from "react"
import { type VariantProps } from "class-variance-authority"
import { CopyIcon } from "lucide-react"
import { toast } from "sonner"

import { Button, buttonVariants } from "./ui/button"
import { cn } from "@/lib/utils"

// Define the possible visual states for the copy action
type CopyState = "idle" | "copied" | "error"

interface CopyEventLinkButtonProps
  extends Omit<React.ComponentProps<"button">, "children" | "onClick">,
    VariantProps<typeof buttonVariants> {
  eventId: string
  clerkUserId: string
}

// Returns the appropriate button label based on the current copy state
function getCopyLabel(state: CopyState) {
  switch (state) {
    case "copied":
      return "Copied!"
    case "error":
      return "Error"
    case "idle":
    default:
      return "Copy Link"
  }
}

export function CopyEventLinkButton({
  eventId,
  clerkUserId,
  className,
  variant,
  size,
  ...props
}: CopyEventLinkButtonProps) {
  const [copyState, setCopyState] = useState<CopyState>("idle") // Manage the copy feedback state

  const handleCopy = () => {
    const url = `${location.origin}/book/${clerkUserId}/${eventId}` // Construct the booking URL

    navigator.clipboard
      .writeText(url)
      .then(() => {
        setCopyState("copied")
        toast("Link copied successfully.", {
          duration: 3000,
        })
        setTimeout(() => setCopyState("idle"), 2000)
      })
      .catch(() => {
        setCopyState("error")
        setTimeout(() => setCopyState("idle"), 2000)
      })
  }

  return (
    <Button
      onClick={handleCopy}
      className={cn(
        buttonVariants({ variant, size }),
        "cursor-pointer",
        className
      )} // Apply variant/size classes + any custom classes
      variant={variant}
      size={size}
      {...props}
    >
      <CopyIcon className="size-4 mr-2" /> {getCopyLabel(copyState)}
    </Button>
  )
}
