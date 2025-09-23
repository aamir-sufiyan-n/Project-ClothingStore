import React from 'react'
import { useState,useEffect } from 'react'
import ProductCard from '../../UI-components/productCard'
import axios from 'axios'

import Navbar from '../../UI-components/Navbar'
import { useCategory } from '../../contexts/CategoryContext'
import { GoChevronRight } from "react-icons/go";//arrow
import { GoChevronLeft } from "react-icons/go";//left arrow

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
   const[page,SetPage]=useState(1)
  const limit=18;

const totalPages = Math.ceil(filtered.length / limit);
  const startIndex = (page - 1) * limit;
  const currentProducts = filtered.slice(startIndex, startIndex + limit);

  

  return (
    <>
    
    <Navbar/>
    <div className=''>
    
    <ProductCard items={currentProducts}/>
   {filtered.length>limit&&(<div className="flex justify-center gap-2 mt-4">
           <button
             disabled={page === 1}
             onClick={() => SetPage(page - 1)}
             className="p-3  hover:bg-gray-200 rounded-full transition-all ease-in-out duration-300"
           >
             <GoChevronLeft/>
           </button>
           <span className='m-2'>
             {page} 
           </span>
           <button
             disabled={page === totalPages}
             onClick={() => SetPage(page + 1)}
             className="p-3  hover:bg-gray-200 rounded-full transition-all ease-in-out duration-300"
           >
             <GoChevronRight/>
           </button>
         </div>)}
    </div>
    </>
  )
}

export default ProductsAll