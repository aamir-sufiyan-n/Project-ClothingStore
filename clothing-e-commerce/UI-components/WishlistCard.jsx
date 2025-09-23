import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom'

import { PiHeartLight } from "react-icons/pi";//b-heart
import { PiHeartFill } from "react-icons/pi";//a-heart
import { WishlistContext } from '../contexts/WishlistContext';
import { CartContext } from '../contexts/CartContext';

const WishlistCard = ({items}) => {

const{wishlist,removeFromWishlist}=useContext(WishlistContext)
const {CartItem,AddToCart}=useContext(CartContext)
if (wishlist.length === 0) {
    return (
      <div className='flex flex-col justify-center items-center w-screen h-[400px]  gap-2'>
      <h1>NO PRODUCTS TO SEE HERE, </h1>
      <Link to="/Allproducts"><button className='p-1 px-2 cursor-pointer hover:bg-amber-400 border-[1px] hover:scale-105 transition-all ease-in-out font-bold '>continue shopping</button></Link>
    </div>
    );}


  return (
    <>
    <div className=''>
      
     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 p-6 ">
      
      {items.map((item, idx) => (
        <div
          key={idx}
          className=" overflow-hidden  bg-white    hover:border-[1px] hover:scale-[1.02] transition-transform ease-in-out duration-250"
        >
          {/* Image + Title Overlay */}
          <div className="relative grid grid-cols-2 overflow-hidden ">

            <Link to={`/product/${item.id}`}><img

              src={item.image}
              alt={item.description}
              className="w-full h-full object-cover "
            />
          </Link>
          <Link to={`/product/${item.id}`}><img

              src={item.imagetwo}
              alt={item.description}
              className="w-full h-full object-cover "
            />
          </Link>
            {/* <div className="absolute inset-0  flex items-center justify-center">
              <h2 className="text-red-500 text-lg font-semibold">
                {item.title}
              </h2>
            </div> */}
          </div>

          {/* Text under image */}
          <div className="p-1 flex flex-col">
            <div className='flex justify-between items-center'>
            <Link title='buy item' to={`/product/${item.id}`}><p className="text-gray-600 text-sm cursor-pointer hover:text-black hover:underline  ">{item.description}</p></Link>
            <Link title="add to wishlist" className='hover:scale-110'>





            <button type='button' className='cursor-pointer' onClick={()=>{removeFromWishlist(item.id)}}>
              {(wishlist.find((p)=>p.id===item.id))?(<PiHeartFill className='text-red-500 ' />):(<PiHeartLight/>)}
              </button>




            </Link>
            </div>
            <p className='text-[min(11px,20px)]'>₹{item.price}/-</p>
            
            {/* <button className='hover:bg-amber-500 w-full mb-1 border-[1px] cursor-pointer transition-all ease-in-out  '>ADD TO CART</button> */}
            
            
            {item.stock === false ? (
                    <button
                      disabled
                      className="bg-gray-200 text-gray-400 w-full mb-1 border-[1px] cursor-not-allowed"
                    >
                    PRODUCT NOT AVAILABLE
                    </button>
                  ) : CartItem.find((p) => p.id === item.id) ? (
                    <Link title="view cart" to="/cart">
                      <button className="bg-amber-400 hover:bg-amber-500 w-full mb-1 border-[1px] cursor-pointer transition-all ease-in-out">
                        VIEW CART
                      </button>
                    </Link>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        AddToCart(item);
                      }}
                      className="bg-white hover:bg-amber-300 w-full mb-1 border-[1px] cursor-pointer transition-all ease-in-out"
                    >
                      ADD TO CART
                    </button>
                  )}
          </div>
        </div>
      ))}
    </div>
    </div>
  
    </>
  )
}

export default  WishlistCard