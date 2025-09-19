import React from 'react'
import { Link } from 'react-router-dom'

const Cards = ({items}) => {

  return (

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4  cursor-pointer">
      
      {items.map((item, idx) => (
        <div
          key={idx}
          className=" overflow-hidden shadow-md bg-white hover:shadow-lg transition hover:border-[1px]"
        >
          {/* img */}
          <div className="relative">
            <Link to='/Allproducts'><img

              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover "
            />
          </Link>

            {/* <div className="absolute inset-0  flex items-center justify-center">
              <h2 className="text-red-500 text-lg font-semibold">
                {item.title}
              </h2>
            </div> */}
            
          </div>

          {/* discription */}
          <div className="p-1">
            <Link title='visit store'><p className="text-gray-600 text-sm cursor-pointer hover:text-black hover:underline  ">{item.text}</p></Link>
            <p className='font-extralight text-[15px]'>explore</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Cards