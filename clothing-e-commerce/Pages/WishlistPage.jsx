import React, { useContext, useEffect, useState } from 'react'
import Navtop from '../UI-components/Navtop'
import axios from 'axios'
import { Link, useParams } from 'react-router-dom'
import { AuthContext } from '../contexts/AuthContext'

import WishlistCard from '../UI-components/WishlistCard'
import { WishlistContext } from '../contexts/WishlistContext'

const WishlistPage = () => {

  const[wished,SetWished]=useState([])
  const{user}=useContext(AuthContext)
  const {wishlist}=useContext(WishlistContext)

 useEffect(()=>{
 const FetchData=async()=>{
    try{
      const res= await axios.get( `http://localhost:5000/users/${user.id}`)
      SetWished(res.data.wishlist)
      // console.log(res.data.wishlist,typeof(res.data))
    }
    catch(error){
      console.error(error)
    }
  }
  FetchData();
  },[wished])

  
 
  return (
    <>

    <Navtop textColor='text-black' cart='true' page=' YOUR WISHLIST '/>
    <div className='  w-full h-full flex flex-col justify-center items-center'>
    <h1 className='text-xl font-bold text-center text-black '></h1>
    <WishlistCard items={wished}/>
    

    </div>
    </>
  )
}

export default WishlistPage