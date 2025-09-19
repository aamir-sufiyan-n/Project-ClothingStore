import React, { useContext, useState,useEffect } from 'react'
import Navbar from '../UI-components/Navbar'
import { CartContext } from '../contexts/CartContext'
import CartCard from '../UI-components/CartCard'
import useAuth, { AuthContext } from '../contexts/AuthContext'
import axios from 'axios'


export const Cart = () => {
  return (
    <>
    <Navbar/>
    <h1 className='sticky top-0 text-center text-2xl font-bold'>YOUR CART</h1>
    <CartCard/>
    </>
  )
}
