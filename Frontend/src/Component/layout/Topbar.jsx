import React from 'react'
import { TbBrandMeta } from "react-icons/tb"
import { IoLogoInstagram} from "react-icons/io"
import { RiTwitterXLine } from "react-icons/ri"

function Topbar() {
    return (
        <div className='bg-rabbit-rad  text-white'>
            <div className='container mx-auto flex justify-between items-center py-3 px-4'>
                <div className='flex items-center space-x-4 hidden md:flex'>
                    <a href="#" className='hover:text-gray-300'>
                        <TbBrandMeta className=' h-5 w-5' />
                    </a>
                    <a href="#" className='hover:text-gray-300'>
                        <IoLogoInstagram className=' h-5 w-5' />
                    </a>
                    <a href="#" className='hover:text-gray-300'>
                    <RiTwitterXLine className=' h-4 w-5'/>
                </a>
                </div>
                <div className='text-sm text-center flex-grow'>
                    <span>We Ship World Wide - Fast and reliable Shipping</span>
                </div>
                <div className="text-sm">
                    <a href="tell:+9340987543" className='hover:text-gray-300'>+91 9340987543</a>
                </div>
            </div>
        </div>
    )
}

export default Topbar