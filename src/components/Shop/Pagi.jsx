import { LayoutGrid, List, Sliders, SlidersHorizontal } from 'lucide-react'
import React from 'react'

function Pagi() {
    return (
        <div className='w-full h-[100px] bg-[#F9F1E7] py-4 px-10 flex justify-between items-center text-black'>
            <div className='flex items-center gap-6'>
                <div className='flex items-center gap-2 cursor-pointer'>
                    <SlidersHorizontal size={20} />
                    <span className='font-medium'>Filter</span>
                </div>
                <LayoutGrid size={20} className='cursor-pointer' />
                <List size={20} className='cursor-pointer' />
                <div className='w-[1px] h-6 bg-gray-400'></div>
            </div>
            <p>Showing 1-16 of 32 results</p>
            <div className='flex items-center gap-6'>
                <div className='flex items-center gap-2'>
                    <span>Show</span>
                    <input type='text' value='16' readOnly className='w-[64px] h-[32px] text-center border border-gray-300' />
                </div>
                <div className='flex items-center'>
                    <span>Sort By</span>
                    <select className='border border-gray-300 h-[32px] px-[8px]'>
                        <option>Default</option>
                        <option>price</option>
                        <option>Popularity</option>
                    </select>
                </div>
            </div>
        </div>
    )
}

export default Pagi
