import React from 'react'
import womencolationImage from "../../assets/womens-collection.webP"
import mencollection from "../../assets/mens-collection.webP"
import { Link } from 'react-router-dom'

const Gendercolaction = () => {
  return (
<section className='py-16 px-4 lg:px-0'>
    <div className=' container mx-auto flex flex-col md:flex-row gap-8'>
        {/* womencollection */}
        <div className=' relative flex-1'>
            <img src={womencolationImage} alt="Women's Collections" className=' w-full h-[700px] object-cover'/>
        <div className='absolute bottom-8 left-8 bg-white bg-opacity-90  p-4 '> 
            <h2 className=' text-2xl font-bold text-gray-900 mb-3' >
                Women's Collaction
            </h2>
            <Link to="collaction/:all?gender=Women" className=' text-gray-900 underline'>
            Shop Now
            </Link>
        </div>
        </div>
        {/* MenCollections */}
        <div className=' relative flex-1'>
            <img src={mencollection} alt="Women's Collections" className=' w-full h-[700px] object-cover'/>
        <div className='absolute bottom-8 left-8 bg-white bg-opacity-90  p-4 '> 
            <h2 className=' text-2xl font-bold text-gray-900 mb-3' >
                Men's Collaction
            </h2>
            <Link to="collaction/:all?gender=Men" className=' text-gray-900 underline'>
            Shop Now
            </Link>
        </div>
        </div>
    </div>

</section>
  )
}

export default Gendercolaction