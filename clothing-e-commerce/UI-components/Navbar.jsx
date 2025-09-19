import React, { useEffect } from 'react'
import { useState } from "react";

import { FaRegHeart } from "react-icons/fa";//wishlist
import { RxHamburgerMenu } from "react-icons/rx";//menu
import { RxCross2 } from "react-icons/rx";//close
import { RiShoppingCartLine } from "react-icons/ri";//cart
import { FiUser } from "react-icons/fi";//user
import { IoExitOutline } from "react-icons/io5";//logout
import { RiArrowDropRightLine } from "react-icons/ri";//arrow
import { LiaShoppingBagSolid } from "react-icons/lia";
import { Link, Navigate } from 'react-router-dom';


import { AuthContext } from '../contexts/AuthContext';
import { useContext } from 'react';
import toast from 'react-hot-toast';
import { useCategory } from '../contexts/CategoryContext';
import { WishlistContext } from '../contexts/WishlistContext';
import { CartContext } from '../contexts/CartContext';
import Search from './Search';
import Drawer from "@mui/material/Drawer";



const Navbar = ({ onMenuClick }) => {


const [open, setOpen] = useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };


  const{SetCategory,Category}=useCategory()


  const logintoast=()=>{
    if(!isLoggedIn)
    {
      toast.error("sign in to use this feature")
    Navigate('/signup')
    }
 

  }
  const {logout,isLoggedIn} = useContext(AuthContext);
  const [Open, SetOpen] = useState(false)
  

  const [menuOpen, setMenuOpen] = useState(false);
  const{wishlist}=useContext(WishlistContext)
  const{CartItem}=useContext(CartContext)


  
  

  return (
    <nav className="w-full bg-white shadow-2xs sticky top-0 z-100">

      <div className="flex items-center justify-between px-6 border-b">
        {/* text-[min(5vw,100px)] */}
        <div className="text-[min(3vw,200px)] font-extrabold tracking-wide ">
          <Link to="/"><h1 className='cursor-pointer'>MUSE</h1></Link>
        </div>
       <Drawer
        anchor="right"         
        open={open}
        onClose={toggleDrawer(false)}
       >
        

        <div role="presentation"
          onClick={toggleDrawer(false)}
          onKeyDown={toggleDrawer(false)}
           className='  md:grid transition-all ease-in-out  grid-rows-2 grid-cols-1 rounded-2xl top-[83px] h-screen right-[-8px] ' onMouseLeave={() => { SetOpen(!Open) }}>
            <div className='bg-gray-200 w-[300px] h-full p-2 '>
              <p>Already have an account?</p><br />
              <p className='font-light text-[15px]'>Sign in for a personalized experience and access to all your benefits and offers.</p>
              <Link to="/Login"><button onClick={() => SetOpen(!Open)} className='bg-amber-500 px-2 cursor-pointer mt-2   '>login</button></Link>

            </div>
            <div className='bg-gray-300 w-[300px] rounded-b-xl h-full p-2'>
              <p>Dont have an account yet?</p><br />
              <p className='font-light text-[15px]'>sign  in to use all the features and shop from us!</p>
              <Link to="/Signup"><button onClick={() => SetOpen(!Open)} className='bg-amber-500 px-2 cursor-pointer '>Signin</button></Link>
            </div>
          </div>
      </Drawer>






        <Search display='hidden'/>
        <div className="flex text-[13px] items-center py-0 space-x-3">
         <div  className='flex gap-5'>
          <div className='flex justify-center items-center gap-1'>
            <Link title={` see ordered items`} to={ isLoggedIn?'/orders':'/signup'}>
          <button onClick={logintoast} className="p-1 rounded-full hover:bg-gray-100 hover:scale-105 transition-all ease-in-out font-extrabold">
            <LiaShoppingBagSolid  size={16} />
            </button>
            </Link>
            {/* {(CartItem.length>0)&&(<span className='  text-black relative top-[-2px]   text-[13px]'>\ {CartItem.length} </span>)} */}
          </div>
          <div className='flex justify-center items-center '>
            <Link title={` see wishlisted items(${wishlist.length})`} to={ isLoggedIn?'/wishlist':'/signup'}>
           <button onClick={logintoast} className="p-1 rounded-full hover:bg-gray-100 hover:scale-105 transition-all ease-in-out">
            <FaRegHeart />
            </button></Link>  
            {(wishlist.length>0 )&&(<p className='  text-black relative top-[-2px]   text-[13px]'>\{wishlist.length} </p>)}
          </div>
          <div className='flex justify-center items-center '>
            <Link title={` see carted items(${CartItem.length})`} to={ isLoggedIn?'/cart':'/signup'}>
          <button onClick={logintoast} className="p-1 rounded-full hover:bg-gray-100 hover:scale-105 transition-all ease-in-out">
            <RiShoppingCartLine />
            </button>
            </Link>
            {(CartItem.length>0)&&(<span className='  text-black relative top-[-2px]   text-[13px]'>\{CartItem.length} </span>)}
          </div>
          <div>
            {!isLoggedIn&&<Link title='login/sign-in'><button onClick={toggleDrawer(true)} className="p-2 rounded-full hover:bg-gray-100 hover:scale-105 transition-all ease-in-out"><FiUser /></button></Link>}


          {/* {!isLoggedIn&&<Link title='login/sign-in'><button onClick={() => { SetOpen(!Open) }} className="p-2 rounded-full hover:bg-gray-100 hover:scale-105 transition-all ease-in-out"><FiUser /></button></Link>} */}
          {isLoggedIn&&<Link title='log out'><button onClick={logout} className="p-2 rounded-full hover:bg-gray-100 hover:scale-105 transition-all ease-in-out"><IoExitOutline size={16} /></button></Link>}

          </div>
           
            {/* {(wishlist.length>0 )&&(<span className=' py-[3px] px-[6px] text-black  absolute top-[14px] right-[105px]  text-[13px]'>\ {wishlist.length} </span>)} */}
            {/* {(CartItem.length>0 )&&((<span className='  text-black relative top-[-3px]   text-[13px]'>\ {CartItem.length} </span>))} */}
          </div>

          


          {/* {Open && (<div className='absolute hidden md:grid transition-all ease-in-out  grid-rows-2 grid-cols-1 rounded-2xl top-[83px] h-screen right-[-8px] ' onMouseLeave={() => { SetOpen(!Open) }}>
            <div className='bg-gray-200 w-[300px] h-full p-2 '>
              <p>Already have an account?</p><br />
              <p className='font-light text-[15px]'>Sign in for a personalized experience and access to all your benefits and offers.</p>
              <Link to="/Login"><button onClick={() => SetOpen(!Open)} className='bg-amber-500 px-2 cursor-pointer mt-2   '>login</button></Link>

            </div>
            <div className='bg-gray-300 w-[300px] rounded-b-xl h-full p-2'>
              <p>Dont have an account yet?</p><br />
              <p className='font-light text-[15px]'>sign  in to use all the features and shop from us!</p>
              <Link to="/Signup"><button onClick={() => SetOpen(!Open)} className='bg-amber-500 px-2 cursor-pointer '>Signin</button></Link>
            </div>
          </div>)
          } */}

          <button 
            className="md:hidden p-2 rounded-full hover:bg-gray-100"
            onClick={() => setMenuOpen(!menuOpen)}
            >
            {menuOpen ? <RxCross2 size={16} /> : <RxHamburgerMenu size={16} />}
          </button>
        </div>
      </div>
      <div className=" ">
        
          <Search display='block'/>
        </div>


      <ul className="hidden md:flex justify-between space-x-8 py-1 px-4 font-medium text-[min(13px,100px)] ">
        
        <div className='flex gap-2'>
        <Link to="/AllProducts"><li className={`cursor-pointer text   hover:text-black hover:scale-105 transition-all duration-75 ease-in-out   ${Category=="men"? " text-black":"font-light text-gray-600"} `} ><button onClick={()=>SetCategory("men")}>MEN</button></li></Link>
        
        <Link to="/AllProducts"><li className={`cursor-pointer    hover:text-blac hover:scale-105 transition-all duration-75 ease-in-out  ${Category=="women"?" text-black":"font-light text-gray-600"} `} ><button onClick={()=>SetCategory("women")}>WOMEN</button></li></Link>
        <Link to="/AllProducts"><li className={`cursor-pointer   hover:text-black hover:scale-105 transition-all duration-75 ease-in-out ${Category=="kids"?" text-black":"font-light text-gray-600"} `} ><button onClick={()=>SetCategory("kids")}>KIDS</button></li></Link>
        <Link to="/AllProducts"><li className={`cursor-pointer    hover:text-black hover:scale-105 transition-all duration-75 ease-in-out  ${Category=="unisex"?" text-black":"font-light text-gray-600"} `} ><button onClick={()=>SetCategory("unisex")}>UNISEX</button></li></Link>
        <Link to="/AllProducts"><li className={`cursor-pointer   hover:text-black hover:scale-105 transition-all duration-75 ease-in-out   ${Category=="accessory"?" text-black":"font-light text-gray-600"}`} ><button onClick={()=>SetCategory("accessory")}>ACCESSORIES</button></li></Link></div>
        <div><Link to="/AllProducts"><li className={`cursor-pointer    hover:text-black hover:scale-105 transition-all duration-75 ease-in-out  ${Category==null?" text-black":"font-light text-gray-600"} `} ><button onClick={()=>SetCategory(null)}>SEE ALL PRODUCTS</button></li></Link></div>
      </ul>


      {menuOpen && (
        <ul className="flex text-[14px] flex-col items-center space-y-4 py-4 text-lg font-medium md:hidden">
          {/* {categories.map((item) => (
            <li
              key={item}
              className="cursor-pointer hover:text-blue-600"
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </li>
          ))} */}
          <Link to="/AllProducts"><li className="cursor-pointer text text-gray-600  hover:text-black hover:scale-105 transition-all duration-75 ease-in-out font-light " >
            <button onClick={()=>{
          SetCategory(null)
          setMenuOpen(false)}}>SEE ALL PRODUCTS</button></li></Link>
        <Link to="/AllProducts"><li  onClick={()=>{
          SetCategory("men")
          setMenuOpen(false)}} className="cursor-pointer text text-gray-600  hover:text-black hover:scale-105 transition-all duration-75 ease-in-out" >Men</li></Link>
        <Link to="/AllProducts"><li  onClick={()=>{
          SetCategory("women")
          setMenuOpen(false)}} className="cursor-pointer text text-gray-600  hover:text-black hover:scale-105 transition-all duration-75 ease-in-out" >Women</li></Link>
        <Link to="/AllProducts"><li  onClick={()=>{
          SetCategory("kids")
          setMenuOpen(false)}} className="cursor-pointer text text-gray-600  hover:text-black hover:scale-105 transition-all duration-75 ease-in-out" >Kids</li></Link>
        <Link to="/AllProducts"><li  onClick={()=>{
          SetCategory("unisex")
          setMenuOpen(false)}} className="cursor-pointer text text-gray-600  hover:text-black hover:scale-105 transition-all duration-75 ease-in-out" >Unisex</li></Link>
        <Link to="/AllProducts"><li  onClick={()=>{
          SetCategory("accessories")
          setMenuOpen(false)}} className="cursor-pointer text text-gray-600  hover:text-black hover:scale-105 transition-all duration-75 ease-in-out" >Accessories</li></Link>
        </ul>
      )}
    </nav>
  );
}

export default Navbar