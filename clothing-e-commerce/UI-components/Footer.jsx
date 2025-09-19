import React from 'react'
import { FaInstagram } from "react-icons/fa";//insta
import { FaFacebook } from "react-icons/fa";//facebook

const Footer = () => {

  return (
    <footer className="bg-white text-gray-700 border-t-[1px] mt-2 ">
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-6 py-10">
        {/* Products */}
        <div>
          <h3 className="font-semibold text-lg mb-4 text-black">products</h3>
          <ul className="">
            {[
              "shirts",
              "t-shirts",
              "jeans",
              "shorts",
              "caps",
              "bags",
              "pants",
              "hoodies",
              "sweatshirts",
            ].map((item) => (
              <li
                key={item}
                className="hover:text-black cursor-pointer transition-colors ease-in-out"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Shop */}
        <div>
          <h3 className="font-semibold text-lg mb-4 text-black ">shop</h3>
          <ul className="">
            {["men", "women", "kids", "unisex"].map((item) => (
              <li
                key={item}
                className="hover:text-black  cursor-pointer transition-colors ease-in-out"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Company Info */}
        <div>
          <h3 className="font-semibold text-lg mb-4 text-black ">company info</h3>
          <ul className="">
            {["about", "stores", "careers", "contact us"].map((item) => (
              <li
                key={item}
                className="hover:text-black  cursor-pointer transition-colors ease-in-out"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p>jgv</p>
        </div>
      </div>

      
      <div className="border-t border-gray-700">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 py-4 text-sm">
          {/* Policies */}
          <div className="flex flex-wrap gap-1 mb-4 md:mb-0">
            <ul className='flex gap-4'>
              <li className="hover:text-black  cursor-pointer transition-colors ease-in-out">privacy policy</li>
              <li className="hover:text-black cursor-pointer transition-colors ease-in-out">terms and conditions</li>
              <li className="hover:text-black cursor-pointer transition-colors ease-in-out">cookie policy</li>
              <li className="hover:text-black cursor-pointer transition-colors ease-in-out">return policy</li>
            </ul>
          </div>

          
          <div className="flex space-x-4">
            <a href="#" className="p-2 rounded-full hover:text-pink-400 hover:scale-105 transition-all ease-in-out">
              <FaInstagram size={18} />
            </a>
            <a href="#" className="p-2 rounded-full hover:text-blue-600 hover:scale-105 transition-all ease-in-out" >
              <FaFacebook size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer