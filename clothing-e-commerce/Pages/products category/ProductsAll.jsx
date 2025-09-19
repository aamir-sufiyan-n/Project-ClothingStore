import React from 'react'
import { useState,useEffect } from 'react'
import ProductCard from '../../UI-components/productCard'
import axios from 'axios'

import Navbar from '../../UI-components/Navbar'
import { useCategory } from '../../contexts/CategoryContext'

const ProductsAll = () => {

    // ``````````````````````````````````````````````````````````````````````````````````````````````````````````````
  const[product,SetProduct]=useState([])
  const {Category}=useCategory()
  useEffect(()=>{
 const FetchData=async()=>{
    try{
      const res= await axios.get("http://localhost:5000/products")
      SetProduct(res.data)
      console.log(res.data)
    }
    catch(error){
      console.error(error)
    }
  }
  FetchData();
  },[])

  // ``````````````````````````````````````````````````````````````````````````````````````````````````````````````
  const filtered= Category?( product.filter(p=>p.gender===Category)):product
  

  return (
    <>
    
    <Navbar/>
    <div className=''>
    
    <ProductCard items={filtered}/>
    </div>
    </>
  )
}

export default ProductsAll