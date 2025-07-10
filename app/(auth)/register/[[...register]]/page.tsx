import { SignUp } from '@clerk/nextjs'
import Image from 'next/image'

export default function RegisterPage () {
    return (
        <main className='flex flex-col items-center p-5 gap-10'>
            <Image
                src='assets/logo.svg'
                width={100}
                height={100}
                alt='Calendra logo' 
            />
            <div className='mt-3 animate-fade-in'>
                <SignUp />
            </div>
        </main>
    )
}