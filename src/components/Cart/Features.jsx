import { CircleCheck, Headset, Trophy, Truck } from 'lucide-react'
import React from 'react'

function Features() {
    return (
        <section className='h-[270px] bg-[#FAF3EA] flex items-center'>
            <div className='mx-auto flex items-center justify-between  max-w-[1334px] w-full'>
                <div className='flex items-center gap-3 w-[337px] h-[70px]'>
                    <Trophy className='w-[60px] h-[60px] text-black shrink-0' />
                    <div className='flex flex-col justify-center'>
                        <h2 className='font-bold text-black
                '>High Quality</h2>
                        <p className='text-[#898989]'>crafted from top materials</p>
                    </div>
                </div>
                <div className='flex items-center gap-3 w-[328px] h-[70px]'>
                    <CircleCheck className='w-[60px] h-[60px] text-black shrink-0' />
                    <div className='flex flex-col justify-center'>
                        <h2 className='font-bold text-black
                '>Warranty Protection</h2>
                        <p className='text-[#898989]'>Over 2 years</p>
                    </div>
                </div>
                <div className='flex items-center
                 gap-3 w-[244px] h-[70px]'>
                    <Truck className='w-[60px] h-[60px] text-black shrink-0' />
                    <div className='flex flex-col justify-center'>
                        <h2 className='font-bold text-black
                '>Free Shipping</h2>
                        <p className='text-[#898989]'>Order over 150$</p></div>
                </div>
                <div className='flex items-center gap-3 w-[259px] h-[70px]'>
                    <Headset className='w-[60px] h-[60px] text-black shrink-0' />
                    <div className='flex flex-col justify-center'>
                        <h2 className='font-bold text-black
                '>24 / 7 Support</h2>
                        <p className='text-[#898989]'>Dedicated Support</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Features