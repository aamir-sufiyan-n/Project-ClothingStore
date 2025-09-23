import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { GoChevronRight } from "react-icons/go";//arrow
import { GoChevronLeft } from "react-icons/go";//left arrow

const ProductManagemengt = () => {

    const[page,SetPage]=useState(1)
  const [Products,SetProducts]=useState([])
  const[category,Setcategory]=useState(null)
  
  const limit=12;

  useEffect(()=>{

    const fetchData= async ()=>{
      try{
        const res=await axios.get(`http://localhost:5000/products`)
        SetProducts(res.data)
        console.log("products to display",res.data)
        
      }
      catch(error){
        console.error(error)
      }
    }
    fetchData()
  },[])

  const filtered= category?( Products.filter(p=>p.gender===category)):Products
  const totalPages = Math.ceil(filtered.length / limit);
  const startIndex = (page - 1) * limit;
  const currentProducts = filtered.slice(startIndex, startIndex + limit);


  return (
    <div className=''>
      
        <div className='flex justify-start p-3 '>
      <Link to={"/dashboard/add"}><button className='bg-white cursor-pointer font-semibold
        hover:scale-105 text-black border-[1px]  transition-all ease-in-out duration-250 p-1 px-2 hover:bg-green-700 hover:text-white border-black '>
        + ADD A PRODUCT</button></Link>
      </div>
      <div className=' px-3  flex gap-2'>
        <ul className='flex gap-5 text-[12px] font-extralightlight'>

          <li><button onClick={()=>Setcategory(null)}
          className={`cursor-pointer    hover:text-black hover:scale-105 transition-all duration-75 ease-in-out  
            ${category==null? " font-semibold text-black":"font-light text-gray-600"} `}>ALL PRODUCTS</button>
          </li>

          <li><button onClick={()=>Setcategory("men")}
          className={`cursor-pointer    hover:text-black hover:scale-105 transition-all duration-75 ease-in-out  
            ${category=="men"?" font-semibold text-black":"font-light text-gray-600"} `}>MEN</button>
          </li>

          <li><button onClick={()=>Setcategory("women")}
          className={`cursor-pointer    hover:text-black hover:scale-105 transition-all duration-75 ease-in-out  
            ${category=="women"?" font-semibold text-black":"font-light text-gray-600"} `}>WOMEN</button>
          </li>

            <li><button onClick={()=>Setcategory("kids")}
          className={`cursor-pointer    hover:text-black hover:scale-105 transition-all duration-75 ease-in-out  
            ${category=="kids"?" font-semibold text-black":"font-light text-gray-600"} `}>KIDS</button>
          </li>

          <li><button onClick={()=>Setcategory("unisex")}
          className={`cursor-pointer    hover:text-black hover:scale-105 transition-all duration-75 ease-in-out  
            ${category=="unisex"?" font-semibold text-black":"font-light text-gray-600"} `}>UNISEX</button>
          </li>

          <li><button onClick={()=>Setcategory("accessory")}
          className={`cursor-pointer    hover:text-black   hover:scale-105 transition-all duration-75 ease-in-out  
            ${category=="accessory"?" font-semibold text-black":" text-gray-600"} `}>ACCESSORIES</button>
          </li>

          

        </ul>
        </div>
        <div className='p-2  h-full grid lg:grid-cols-3 md:grid-cols-2'>
        {currentProducts?.map((item,index)=>(
            <Link to={`/dashboard/Products/${item.id}`}
            key={item.id}>
            <div className='grid grid-cols-2  mb-1.5  items-center overflow-hidden  bg-white hover:scale-[1.02] hover:border-[1px] transition-transform duration-250 ease-in-out  content-between justify-start' key={index}>
                <div className='flex items-center justify-center w-30 h-30 overflow-clip '>
               <img src={item.image}
              alt={item.description}
              className="w-full h-full object-cover "/>
 
                </div >
                
                    <div className=' flex flex-col '>
                        <h1 className='text-[min(13px,20px)]'>{item.description.toUpperCase()}</h1>
                        <p className='text-[15px]'>price: {item.price}Rs.</p>
                    </div>
    
            </div>
            </Link>
        ))}
        </div>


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
  )
}

export default ProductManagemengt