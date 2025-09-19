import React, { useEffect, useState } from 'react'
import Navbar from '../UI-components/Navbar'
import Banner from '../UI-components/Banner'
import Footer from '../UI-components/Footer'
import Cards from '../UI-components/Cards'
import axios from 'axios'
import Drawer from 'react-modern-drawer'



const Home = () => {
  const[images,Setimages]=useState([])
 



  useEffect(()=>{
 const FetchData=async()=>{
    try{
      const res= await axios.get("http://localhost:5000/cardImages")
      Setimages(res.data)
      
    }
    catch(error){
      console.error(error)
    }
  }
  FetchData();
  },[])
  
  
  
  
 
  return (
    <>
   <Navbar/>
   
   <Banner/>
   <h1 className='text-5xl font-bold m-5'>DONT MISS OUT</h1>
   <Cards items={images}/>
   <Footer/>
   
   
    </>
  )
}

export default Home