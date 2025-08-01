import { currentUser } from "@clerk/nextjs/server"
import PublicNavBar from "@/components/public-nav-bar"
import PrivateNavBar from "@/components/private-nav-bar"

export default async function MainLayout ({ children }: { children: React.ReactNode }) {
    const user = await currentUser()
    return (
        <main className="relative">
            { user ?  <PrivateNavBar /> : <PublicNavBar /> }
            <section className="pt-36">
                { children }
            </section>
        </main>
    )
}