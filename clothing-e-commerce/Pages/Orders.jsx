import React, { useContext, useEffect, useState } from 'react'
import Navtop from '../UI-components/Navtop'
import axios from 'axios'
import { AuthContext } from '../contexts/AuthContext'
import { Link } from 'react-router-dom'

const Orders = () => {

const {user}=useContext(AuthContext)
  const [orders,Setorders]=useState([])

  useEffect(()=>{
    const FetchData=async()=>{
      let res=await axios.get(`http://localhost:5000/users/${user.id}`)
      Setorders(res.data.orders||[])
      console.log(res.data.orders)
    }
    FetchData()
},[user])

console.log(typeof(orders))
if (orders.length === 0) {
    return (
      <>
      <Navtop textColor='text-black' cart='true' page='YOUR ORDERS' position='sticky'/>
      <div className="p-10 text-center flex flex-col gap-2">
        <h2 className="text-2xl font-semibold">No orders yet</h2>
         <Link to="/Allproducts"><button className='p-1 px-2 cursor-pointer hover:bg-amber-400 border-[1px] hover:scale-105 transition-all ease-in-out font-bold '>continue shopping</button></Link>
      </div>
      </>
    );}
  return (
    <>
    <Navtop textColor='text-black' cart='true' page='YOUR ORDERS' position='sticky'/>

    <div className=' p-5'>

    <div className=' h-screen '>
        
        <div className='p-2  h-full  '>
        {orders?.map((item,index)=>(
            
            <div className='grid grid-cols-4 mb-1.5 justify-start items-center   overflow-hidden  bg-white hover:shadow-lg shadow-md  hover:border-[1px] px-2  ' key={index}>
                <div className='flex items-center justify-center w-50 h-50 overflow-hidden gap-2 '>
               <Link to={`/product/${item.id}`}><img

              src={item.image}
              alt={item.description}
              className="w-full h-full object-cover "
            />
          </Link>
          <Link to={`/product/${item.id}`}><img

              src={item.imagetwo}
              alt={item.description}
              className="w-full h-full object-cover "
            />
          </Link>
          
                </div>
                
                    <div>
                        <h1 className='text-[min(15px,10pxpx)]'>{item.description.toUpperCase()}</h1>
                        <p className='text-[15px]'>price: {item.price}Rs.</p>
                    </div>
                    <div>
                        <ul className=' text-[13px]'>
                            {/* <li>product id:{item.id}</li> */}
                            
                            <li>Quantity: {item.quantity}</li>
                            <li>Total: <span className='font-bold'>{item.quantity*item.price}</span></li>
                            <li>Date:{item.date}</li>
                            <li>Time:{item.time}</li>
                            

                        </ul>
                    </div>
                    <div className=''>
                        <p>Orderstatus: <span className={`${item.status=="pending"&&"text-red-500"} ${item.status=="shipped"&&"text-blue-500"}${item.status=="delivered"&&"text-green-500"}`}>{item.status}</span></p>
                    </div>
            
                

            </div>
        ))}
        </div>
       
        


    </div>
    </div>
    </>
  )
}

export default Orders