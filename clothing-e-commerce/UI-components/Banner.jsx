import React from 'react'
import { Link } from 'react-router-dom'
import { useCategory } from '../contexts/CategoryContext'


const Banner = () => {
  const {SetCategory}=useCategory()
  return (
    <>
    <div>

        <img className='hidden md:block' src="https://images.pexels.com/photos/9565915/pexels-photo-9565915.jpeg" alt="image" />

        <img className='md:hidden' src="https://images.pexels.com/photos/9565901/pexels-photo-9565901.jpeg" alt="img" />
        <div className='absolute lg:top-[350px] md:top-[300px] md:left-[30px] top-[300px] left-20 block'>
            <h1 className='text-[min(5vw,200px)]  block font-extrabold text-white'>Wear <span className='text-amber-600'>Confidence,</span></h1>
            <h1 className='text-[min(5vw,200px)] block font-extrabold text-white'>grab yours now.</h1>

            
            
            <Link to="/AllProducts"><button onClick={()=> SetCategory(null)} className='button mt-5 scale-105 hover:scale-110 transition-all ease-in-out duration-100 cursor-pointer'>SHOP NOW</button></Link>
        </div>
    </div>
    </>
  )
}

export default Banner