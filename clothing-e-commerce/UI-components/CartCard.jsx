import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiPlus } from "react-icons/fi"//plus
import { HiOutlineMinus } from "react-icons/hi";//minus
import axios from 'axios'
import { AuthContext } from '../contexts/AuthContext';
import { CartContext } from '../contexts/CartContext';
import { MdOutlineDeleteOutline } from "react-icons/md";//delete

const CartCard = () => {   
    const{isLoggedIn}=useContext(AuthContext)
    const {CartItem,incrementQuantity,decrementQuantity,removeFromCart}=useContext(CartContext)


    const total = CartItem.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = CartItem.reduce((sum, item) => sum + item.quantity, 0);

  if (CartItem.length === 0) {
    return (
      <div className="p-10 text-center flex flex-col gap-2">
        <h2 className="text-2xl font-semibold">Your cart is empty</h2>
         <Link to="/Allproducts"><button className='p-1 px-2 cursor-pointer hover:bg-amber-400 border-[1px] hover:scale-105 transition-all ease-in-out font-bold '>continue shopping</button></Link>
      </div>
    );}







  return (
<>
<div className=''>

    <div className='grid grid-cols-1 md:grid-cols-2 h-screen '>
        
        <div className='p-2 overflow-y-auto h-full scrollbar-hide'>
        {CartItem.map((item,index)=>(
            
            <div className='grid grid-cols-2 mb-1.5 justify-start items-start   overflow-hidden  bg-white hover:shadow-lg shadow-md  hover:border-[1px] p-2  ' key={index}>
                <div className='flex items-center justify-center w-40 h-40 overflow-hidden '>
               <Link to={`/product/${item.id}`}><img

              src={item.image}
              alt={item.description}
              className="w-full h-full object-cover "
            />
          </Link>
                </div>
                <div className='flex flex-col justify-between gap-2'>
                    <div>
                        <h1 className='text-[min(15px,10pxpx)]'>{item.description.toUpperCase()}</h1>
                        <p className='font-bold'>{item.price}Rs.</p>
                    </div>
                    <div>
                        <ul className=' text-[13px]'>
                            {/* <li>product id:{item.id}</li> */}
                            
                            <li>Quantity: {item.quantity}</li>
                            <li>Total: <span className='font-bold'>{item.quantity*item.price}</span></li>

                        </ul>
                    </div>
                    <div className='border-[1px] flex justify-between w-2/4 px-2 p-0.5'>
                        {(item.quantity>1)?(<button className='cursor-pointer hover:scale-105' onClick={()=>decrementQuantity(item.id)}><HiOutlineMinus/></button>):
                        (<button onClick={()=>removeFromCart(item.id)}className=' px-1 py-1 scale-[min(2vw),100px] cursor-pointer hover:bg-red-400' >
                            <MdOutlineDeleteOutline/>
                        </button>)}
                    
                                         
                     {item.quantity} <button onClick={()=>incrementQuantity(item.id)} className='cursor-pointer hover:scale-105'><FiPlus/></button>
                    
                    </div>
            
                </div>

            </div>
        ))}
        </div>
        <div className='flex justify-center items-center '>
            <div className='w-2/4 flex flex-col gap-2' >
                <div className='flex flex-col gap-1.5'>
                    <div className='flex justify-between text-[13px] '> <h1>Order price:</h1>
                    <p className='font-bold'>₹{total}</p>
                    </div>
                    <div className='flex justify-between text-[13px] '> <h1>Total Items:</h1>
                    <p className='font-bold'>{totalItems} items </p>
                    </div>
                    <div className='flex justify-between text-[13px] '> <h1 className=''>Estimated delivery fee:</h1>
                    <p className='font-bold'>free</p>
                    </div>
                    <div className='flex justify-between text-[16px] '> <h1>TOTAL:</h1>
                    <p className='font-bold'>₹{total}/-</p>
                    </div>
                </div>
                <Link to="/checkout" ><button className='w-full bg-amber-500 p-1.5 px-2.5 mt-1.5 cursor-pointer hover:bg-amber-600'>CONTINUE TO CHECKOUT</button></Link>
                {!isLoggedIn&&(<Link to='/signup'><button className='w-full bg-gra7-500 p-1.5 px-2.5'>SIGN IN</button></Link>)}
                <div></div>
            </div>
        </div>
        


    </div>
    </div>
    </>
  )
}

export default CartCard