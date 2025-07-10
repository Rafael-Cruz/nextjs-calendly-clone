'use client'

import { SignIn } from "@clerk/nextjs"
import Image from "next/image"
import { neobrutalism } from '@clerk/themes'

export default function LandingPage() {
    return (
        <main className='flex flex-col md:flex-row items-center p-10 gap-24 animate-fade-in'>
            <section className="flex flex-col items-center">
                <Image
                    src='/assets/logo.svg'
                    width={300}
                    height={300}
                    alt='Calendra logo'
                />
                <h1 className="text-2xl lg:text-3xl font-black text-center">
                    Your time, perfectly planned
                </h1>
                <p className="font-extralight text-center mt-3">
                    Join millions of professionals who easily book meetings with the #1 scheduling tool
                </p>
                <Image
                    src='/assets/planning.svg'
                    width={500}
                    height={500}
                    alt=''
                />
            </section>

            <div className="mt-3">
                <SignIn
                    routing="hash" 
                    appearance={{
                        baseTheme: neobrutalism
                    }}
                />
            </div>
        </main>
    )
}