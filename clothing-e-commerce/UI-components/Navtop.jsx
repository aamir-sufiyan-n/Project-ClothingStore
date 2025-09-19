import React from 'react'
import { useState } from "react";
import { IoIosSearch } from "react-icons/io";//search
import { FaRegHeart } from "react-icons/fa";//wishlist
import { RxHamburgerMenu } from "react-icons/rx";//menu
import { RxCross2 } from "react-icons/rx";//close
import { RiShoppingCartLine } from "react-icons/ri";//cart
import { FiUser } from "react-icons/fi";//user
import { IoExitOutline } from "react-icons/io5";//logout
import { LiaShoppingBagSolid } from "react-icons/lia";

import { Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { useContext } from 'react';
import { CartContext } from '../contexts/CartContext';
import { WishlistContext } from '../contexts/WishlistContext';
const Navtop = ({textColor="text-white",cart='true',page="",position="sticky"}) => {

  const{CartItem}=useContext(CartContext)
  const{wishlist}=useContext(WishlistContext)

  const logintoast=()=>{
    if(!isLoggedIn)
      toast.error("sign in to use this feature")

  }
    
    const {logout,isLoggedIn} = useContext(AuthContext);
  return (
   <nav   className={`w-full  ${position} top-0 z-100 ${textColor}`}>

      <div className="flex items-center justify-between px-6  ">
        {/* text-[min(5vw,100px)] */}
        <div className="text-[min(5vw,700px)] font-extrabold tracking-wide ">
          <Link to="/"><h1 className='cursor-pointer'>MUSE</h1></Link>
        </div>
        <h1 className='text-2xl font-bold'>{page}</h1>


       
        <div className='flex gap-5'>
          <div className='flex justify-center items-center gap-1'>
                      <Link title={` see ordered items`} to={ isLoggedIn?'/orders':'/signup'}>
                    <button onClick={logintoast} className="p-1 rounded-full hover:bg-gray-100 hover:scale-105 transition-all ease-in-out font-extrabold">
                      <LiaShoppingBagSolid  size={16} />
                      </button>
                      </Link>
                      {/* {(CartItem.length>0)&&(<span className='  text-black relative top-[-2px]   text-[13px]'>\ {CartItem.length} </span>)} */}
                    </div>

        <div className='flex justify-center items-center gap-1'>{(cart=='true'&&<Link title='see wishlist ' to={ isLoggedIn?'/wishlist':'/signup'}><button onClick={logintoast} className=" rounded-full hover:p-1 hover:bg-gray-100 hover:scale-105 transition-all ease-in-out"><FaRegHeart /></button></Link>)}
        {(cart==="true"&&wishlist.length>0 )&&(<span className='  text-black relative top-[-3px]   text-[13px]'>\ {wishlist.length} </span>)}
        </div>
        <div className='flex justify-center items-center gap-1'>
        {(cart==="true")&& <Link title='visit cart' to={ isLoggedIn?'/cart':'/signup'}><button onClick={logintoast} className=" rounded-full hover:bg-gray-100 hover:p-1 hover:scale-105 transition-all ease-in-out"><RiShoppingCartLine /></button></Link>}
            {(cart==="true"&&CartItem.length>0)&&(<span className='  text-black relative top-[-3px]   text-[13px]'>\ {CartItem.length} </span>)}
        </div>
        {isLoggedIn&&<Link title='log out'><button onClick={logout} className="p-1 rounded-full hover:bg-gray-100 hover:scale-105 transition-all ease-in-out"><IoExitOutline size={16} /></button></Link>}
          </div>

        
      </div>

    </nav>
  )
}

export default Navtop