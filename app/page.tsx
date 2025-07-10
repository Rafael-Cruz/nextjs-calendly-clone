import { auth } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"
import LandingPage from "./components/landing-page"

export default async function HomePage() {
    const { userId } = await auth()

  // Protect the route by checking if the user is signed in
  if (!userId) {
    return <LandingPage />
  }

  return redirect('/events')
}
