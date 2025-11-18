import React from 'react'
import { Link } from 'react-router-dom'
import { TbBrandMeta } from "react-icons/tb"
import { IoLogoInstagram } from "react-icons/io"
import { RiTwitterXLine } from "react-icons/ri"
import {FiPhoneCall} from "react-icons/fi"

const Footer = () => {
    return (
        <footer className=' border-t py-12 '>
            <div className='container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 py-4 lg:px-0'>
                <div>
                    <h3 className='text-lg text-gray-800 mb-4 '>News Letter</h3>
                    <p className=' text-gray-500 mb-4 '> Be the fist to hear about new Products ,exclusive events,and online offers</p>
                    <p className='font-medium text-sm text-gray-600 mb-6'>Sing Up and Get 10% off your first Order.</p>

                    {/* news letter */}
                    <form className='flex'>
                        <input type="email" required placeholder='Enter Your Email' className=' p-3 wfull text-sm border-l border-b border-gray-300 rounded-l-md focus:outline-none  focus:ring-2 focus:ring-gray-500 transition-all' />
                        <button type='submit' className='bg-black text-white px-6 py-3 text-sm rounded-r-md hover:bg-gray-800 transition-all'>suscibe</button>
                    </form>
                </div>
                {/* shopbox */}
                <div>
                    <h3 className='text-lg  text-gray-800 mb-4'>shop</h3>
                    <ul className=' space-y-2 text-gray-500'>
                        <li>
                            <Link to="#" className='hover:text-gray-500 transition-colors'>Men's top wear</Link>
                        </li>
                        <li>
                            <Link to="#" className='hover:text-gray-500 transition-colors'>Women's top wear</Link>
                        </li>
                        <li>
                            <Link to="#" className='hover:text-gray-500 transition-colors'>Men's Bottem wear</Link>
                        </li>
                        <li>
                            <Link to="#" className='hover:text-gray-500 transition-colors'>Women's Bottem wear</Link>
                        </li>
                    </ul>

                </div>
                <div>

                    <h3 className='text-lg  text-gray-800 mb-4'>Support</h3>
                    <ul className=' space-y-2 text-gray-500'>
                        <li>
                            <Link to="#" className='hover:text-gray-500 transition-colors'>Contact Us</Link>
                        </li>
                        <li>
                            <Link to="#" className='hover:text-gray-500 transition-colors'>About Us</Link>
                        </li>
                        <li>
                            <Link to="#" className='hover:text-gray-500 transition-colors'>FAQ</Link>
                        </li>
                        <li>
                            <Link to="#" className='hover:text-gray-500 transition-colors'>Features</Link>
                        </li>
                    </ul>

                </div>
                {/* Follow Us */}
                <div>
                    <h3 className='text-lg text-gray-800 mb-4 '>Follow Us</h3>
                    <div className='flex items-center space-x-4 mb-6 '>
                        <a href="https://www.facebook.com" target='_blank' rel='noopener noreferrer' className='hover:text-gray-800'>
                            <TbBrandMeta className=' h-5 w-5' />
                        </a>
                       <a href="https://www.facebook.com" target='_blank' rel='noopener noreferrer' className='hover:text-gray-800'>
                            <IoLogoInstagram className=' h-5 w-5' />
                        </a>
                         <a href="https://www.facebook.com" target='_blank' rel='noopener noreferrer' className='hover:text-gray-800'>
                            < RiTwitterXLine className=' h-4 w-4' />
                        </a>
                    </div>
                    <p className=' text-gray-500 '> Call Us</p>
                    <p><FiPhoneCall  className='inline-block mr-2 '/>+91 9340987543</p>
                </div>

            </div>
    {/* footer bootem */}
    <div className='container mx-auto mt-12 px-4 lg:px-0 border-t border-gray-200 pt-6'>
        <p className=' text-gray-500 text-sm tracking-tighter text-center'>&copy; 2025, CompileTab.All Rights Reserved</p>
    </div>
        </footer> 
    )
}

export default Footer