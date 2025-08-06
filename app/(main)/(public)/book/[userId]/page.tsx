import PublicProfile from "@/components/public-profile"
import { clerkClient } from "@clerk/nextjs/server"

export default async function PublicProfilePage({
  params,
}: {
  params: Promise<{ userId: string }>
}) {
  const { userId } = await params
  const client = await clerkClient()
  const user = await client.users.getUser(userId)
  const { fullName } = user

  return <PublicProfile userId={userId} fullName={fullName} />
}
