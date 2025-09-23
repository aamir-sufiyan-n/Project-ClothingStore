import React, { useContext, useEffect, useState } from 'react'
import Navtop from '../UI-components/Navtop'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'
import { WishlistContext } from '../contexts/WishlistContext'
import { PiHeartLight } from "react-icons/pi";//b-heart
import { PiHeartFill } from "react-icons/pi";//a-heart
import { MdOutlineDeleteOutline } from "react-icons/md";//delete
import Footer from '../UI-components/Footer'
import { CartContext } from '../contexts/CartContext'


const ProductDetails = () => {
  const {id}=useParams()
  const[item,SetItem]=useState({})

  // useEffect(()=>{
  //   const res=axios.get(`http://localhost:5000/products/${id}`)
  //   Setproduct(res)
  // },[id])
  useEffect(()=>{
 const FetchData=async()=>{
    try{
      const res= await axios.get(`http://localhost:5000/products/${id}`)
      SetItem(res.data)
      // console.log(res.data)
    }
    catch(error){
      console.error(error)
    }
  }
  FetchData();
  },[id])

  const {wishlist,toggleWishlist}=useContext(WishlistContext)
  const{removeFromCart,CartItem,AddToCart}=useContext(CartContext)


  return (



    <>
    <Navtop textColor="text-black" cart='true' position="fixed" />
    <div   className='grid md:grid-cols-2 grid-cols-1 h-screen '>

         <div  className='grid grid-cols-2   overflow-y-auto scrollbar-hide '>{/*flex justify-center md:justify-start */}
          <img src={item.imagethree} alt={item.description} className=' w-full col-span-2 ' />
          <div className='flex'>
          <img src={item.image} alt={item.description} className=' w-full  ' />
          <img src={item.imagetwo} alt={item.description} className=' w-full  ' />
          </div>



        </div>
        <div className='flex flex-col justify-center items-center gap-2 p-[60px]'>
          <div className='flex flex-row gap-3'>
            <h1 className='font-light text-[20px]'>{item.description}/{item.gender}</h1>
            <button className='cursor-pointer' onClick={(e)=>{
                          e.stopPropagation
                          toggleWishlist(item)
                          }}>
                          {(wishlist.find((p)=>p.id===item.id))?(<PiHeartFill className='text-red-500 ' size={20} />):(<PiHeartLight size={20} />)}
                          </button>
            </div>
            <p className='font-light text-[13px] text-center'>{item.title}</p>
            <ul className='flex gap-3'>
            {item?.sizes?.map((p) => (<li key={p}><button className='border-[1px] px-2' >{p}</button></li>))}
            </ul>
            <div>
            <p className='font-bold'>₹{item.price}</p>
            </div>
            <p></p>
            
            

            <div className='flex flex-col gap-2'>



              {item.stock === false ? (
                      <button
                        disabled
                        className="bg-gray-200 text-gray-400 w-full mb-1 border-[1px] cursor-not-allowed"
                      >
                        NOT AVAILABLE
                      </button>
                    ) : CartItem.find((p) => p.id === item.id) ? (
                      <Link title="view cart" to="/cart">
                        <button className="bg-amber-400 p-1 px-3 hover:bg-amber-500 w-full mb-1 border-[1px] cursor-pointer transition-all ease-in-out">
                          VIEW CART
                        </button>
                      </Link>
                    ) : (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          AddToCart(item);
                        }}
                        className="bg-white p-1 px-3 hover:bg-amber-300 w-full mb-1 border-[1px] cursor-pointer transition-all ease-in-out"
                      >
                        ADD TO CART
                      </button>
                    )}

                
            {item.stock === true && <Link to="/checkout"  state={{ product: { ...item, quantity: 1 } }}><button className='border-[1px] px-3 py-1 w-full hover:bg-amber-400'>BUY NOW</button></Link>}
            </div>
            
        </div>
        
        

    </div>
    <Footer/>
    
    
    </>
  )
}

export default ProductDetails