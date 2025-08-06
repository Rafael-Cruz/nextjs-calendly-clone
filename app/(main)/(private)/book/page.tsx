import { auth } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"

export default async function BookPage() {
  const { userId, redirectToSignIn } = await auth()

  if (!userId) {
    redirectToSignIn()
  }

  return redirect(`/book/${userId}`)
}
