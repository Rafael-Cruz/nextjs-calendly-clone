import { Button } from "@/components/ui/button";
import { CalendarPlus } from "lucide-react";
import Link from "next/link";

export default function EventsPage() {
    return (
        <section className="flex flex-col items-center gap-16 animate-fade-in">
            <div className="flex gap-4 items-baseline">
                <h1 className="text-4xl xl:text-5xl font-black mb-6">
                    Events
                </h1>
                <Button className="text-xl py-6 duration-500" asChild>
                    <Link href="/events/new">
                        <CalendarPlus className="size-7" />
                        Create event
                    </Link>
                </Button>
            </div>
        </section>        
    )
}