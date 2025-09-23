import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom'

import { PiHeartLight } from "react-icons/pi";//b-heart
import { PiHeartFill } from "react-icons/pi";//a-heart
import { WishlistContext } from '../contexts/WishlistContext';
import { CartContext } from '../contexts/CartContext';

const ProductCard = ({items}) => {

const{wishlist,toggleWishlist}=useContext(WishlistContext)
const{CartItem,AddToCart}=useContext(CartContext)



  return (
    <>
    
     <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-3 p-6  ">
      
      {items.map((item, idx) => (
        <div
          key={idx}
          className=" overflow-hidden  bg-white hover:shadow-md   hover:border-[1px] hover:scale-[1.02] transition-transform ease-in-out duration-250"
        >
          
          <div className="relative">
            <Link to={`/product/${item.id}`}><img

              src={item.image}
              alt={item.description}
              className="w-full h-full object-cover "
            />
          </Link>
          </div>

          {/* Text under image */}
          <div className="p-1 flex flex-col">
            <div className='flex justify-between items-center'>
            <Link title='buy item' to={`/product/${item.id}`}><p className="text-gray-600 text-sm cursor-pointer hover:text-black hover:underline  ">{item.description}</p></Link>
            <Link title="add to wishlist" className='hover:scale-110'>

            {/* wishlist */}
            <button className='cursor-pointer' onClick={(e)=>{
              e.stopPropagation
              toggleWishlist(item)
              }}>
              {(wishlist.find((p)=>p.id===item.id))?(<PiHeartFill className='text-red-500 ' />):(<PiHeartLight/>)}
              </button>
            </Link>
            </div>


            <p className='text-[min(11px,20px)]'>₹{item.price}/-</p>
            
            {/* cart */}


            

              {/* {(CartItem.find((p)=>p.id===item.id))?
              (<Link title='view cart' to="/cart">
                <button className='bg-amber-400 hover:bg-amber-500 w-full mb-1 border-[1px] cursor-pointer transition-all ease-in-out'>
                  VIEW CART
                </button>
              </Link>):
              (<Link title='add to cart'>
                <button onClick={(e)=>{
              e.stopPropagation 
              AddToCart(item)}}
              className='bg-white hover:bg-amber-300 w-full mb-1 border-[1px] cursor-pointer transition-all ease-in-out'>
                  ADD TO CART
                </button>
              </Link>)} */}


              {item.stock === false ? (
        <button
          disabled
          className="bg-gray-200 text-gray-400 w-full mb-1 border-[1px] cursor-not-allowed"
        >
          NOT AVAILABLE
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
  
    </>
  )
}

export default ProductCard