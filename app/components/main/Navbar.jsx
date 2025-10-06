import Image from 'next/image'
import React from 'react'
import Button from '../Reusable/Button'

const Navbar = () => {
    return (
        <div className='flex px-4 items-center py-3 justify-between'>

            {/* Logo or name */}
            <div className='flex items-center gap-2 justify-center'>
                <Image src='/Logo.png' alt='Logo' width={400} height={400} className='w-12' />
                <div className='text-white font-bold uppercase -mt-2'>oprox AI</div>
            </div>

            {/* Only For devices bigger than mobile */}
            <div className='hidden -gap-2 lg:gap-4 -mt-1.5 md:flex'>
                <Button href="#start" title='start' />
                <Button href="#features" title='Features' />
                <Button href="#help" title='Help' />
                <Button href="#resources" title='Resources' />
                <Button href="#pricing" title='Pricing' />
            </div>

            <div className='flex gap-2 -mt-1.5'>
                <Button title='Login' type='submit' />
                <Button title='Signup' type='submit' filledButton />
            </div>

        </div>
    )
}

export default Navbar