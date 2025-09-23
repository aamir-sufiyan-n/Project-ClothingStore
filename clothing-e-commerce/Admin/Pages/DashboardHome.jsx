import React from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { useEffect, useState } from "react";
import axios from "axios";
import { PieChart, Pie, Cell, Legend } from "recharts";
import { TbUsers } from "react-icons/tb";//users
import { TbUserOff } from "react-icons/tb";//banned user
import { BsBox2 } from "react-icons/bs";//box
import { LiaShippingFastSolid } from "react-icons/lia";//order
import { BsCurrencyRupee } from "react-icons/bs";//rupee


const COLORS = ["#ef4444", "#3b82f6", "#22c55e"];

const DashboardHome = () => {

  const [orderData, setOrderData] = useState([]);
  const [usersdata,SetUsers]=useState([])

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("http://localhost:5000/users");
        const users = res.data;
        SetUsers(res.data);
        const counts = { pending: 0, shipped: 0, delivered: 0 };

        users.forEach(user => {
          user.orders?.forEach(order => {
            if (counts[order.status] !== undefined) {
              counts[order.status] += 1;
            }
          });
        });

        setOrderData([
          { name: "Pending", value: counts.pending },
          { name: "Shipped", value: counts.shipped },
          { name: "Delivered", value: counts.delivered },
        ]);
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    };

    fetchUsers();
  }, []);


  const data = [
  { name: "Jan", sales: 3000 },
  { name: "Feb", sales: 3500 },
  { name: "March", sales: 5000 },
  { name: "April", sales: 4580 },
  { name: "may", sales: 5780 },
];


// `````````````````````````````````````````````````````````````````````````````````````````````````````````````````

let FilteredUsers=usersdata.filter((element)=>element.role!=="admin"&&element.role!=="suspended")
let ordercount=0
{usersdata.forEach(user => {
    user.orders?.forEach(order => {
    ordercount++});
  });
}

let suspended=usersdata.filter((element)=>element.role=="suspended")

// ``````````````````````````````````````````````````````````````````````````````````````````````````````````````````
const [OrderData,SetOrderData]=useState([])
useEffect(()=>{
  const fetchOrders= async()=>{
    try{
      const res= await axios.get(`http://localhost:5000/OrderData`)
       SetOrderData(res.data)
    }
    catch(error){
      console.error(error)
    }
  }
  fetchOrders()
},[])

const totalEarning = OrderData.reduce((sum, order) => sum + (order.total || 0), 0);


// ``````````````````````````````````````````````````````````````````````````````````````````````````````````````````
const [Products,SetProducts]=useState([])
useEffect(()=>{
  const fetchProducts= async()=>{
    try{
      const res= await axios.get(`http://localhost:5000/products`)
      SetProducts(res.data)
    }
    catch(error){
      console.error(error)
    }
  }
  fetchProducts()
},[])
let  TotalProducts=0
 Products.forEach((product)=>TotalProducts++)

 let stockout=0
 Products.forEach((p)=>{
  if(p.stock===false)
  stockout++})



// ````````````````````````````````````````````````````````````````````````````````````````````````````````````````````


  return (
    <div>
      <div className='flex  justify-between  p-5 gap-5'>
        <div className='h-40 w-full bg-white rounded shadow flex flex-col justify-center items-center  p-4 hover:scale-105 hover:border-[1px] transition-transform duration-250 ease-in-out '>
          <h1 className=' text-[13px] text-gray-600 text-center font-semibold '>ACTIVE USERS</h1>
          <div className='grid grid-cols-2 gap-4 align-middle items-center'>
          <p className=' text-[23px] font-extrabold text-blue-600  '><TbUsers size={28}/></p>
          <p className='text-center text-[23px] font-semibold'>{FilteredUsers.length}</p>
          </div>
        </div>
        <div className='h-40 w-full bg-white rounded shadow flex flex-col justify-center items-center  p-4 hover:scale-105 hover:border-[1px] transition-transform duration-250 ease-in-out'>
          <h1 className=' text-[13px] text-gray-600 text-center font-semibold '>SUSPENDED USERS</h1>
          <div className='grid grid-cols-2  gap-4 align-middle items-center'>
          <p className=' text-[23px] font-extrabold text-red-600  '><TbUserOff size={28}/></p>
          <p className='text-center text-[23px] font-semibold'>{suspended.length}</p>
          </div>
        </div>
         <div className='h-40 w-full bg-white rounded shadow flex flex-col justify-center items-center  p-4 hover:scale-105 hover:border-[1px] transition-transform duration-250 ease-in-out'>
          <h1 className=' text-[13px] text-gray-600 text-center font-semibold '>ORDERS</h1>
          <div className='grid grid-cols-2 gap-4 align-middle items-center'>
          <p className=' text-[23px] font-extrabold text-amber-600  '><LiaShippingFastSolid size={28}/></p>
          <p className='text-center text-[23px] font-semibold'>{ordercount}</p>
          </div>
        </div>
        
        <div className='h-40 w-full bg-white rounded shadow flex flex-col justify-center items-center  p-4 hover:scale-105 hover:border-[1px] transition-transform duration-250 ease-in-out'>
          <h1 className=' text-[13px] text-gray-600 text-center font-semibold '>PRODUCTS</h1>
          <div className='grid grid-cols-2 gap-4 align-middle items-center'>
          <p className=' text-[23px] font-extrabold text-yellow-500  '><BsBox2 size={28}/></p>
          <p className='text-center text-[23px] font-semibold'>{TotalProducts}</p>
          </div>
        </div>
        <div className='h-40 w-full bg-white rounded shadow flex flex-col justify-center items-center  p-4 hover:scale-105 hover:border-[1px] transition-transform duration-250 ease-in-out'>
          <h1 className=' text-[13px] text-gray-600 text-center font-semibold '>STOCKOUT</h1>
          <div className='grid grid-cols-2 gap-4 align-middle items-center'>
          <p className=' text-[23px] font-extrabold text-red-600  '><BsBox2 size={28}/></p>
          <p className='text-center text-[23px] font-semibold'>{stockout}</p>
          </div>
        </div>
         <div className='h-40 w-full bg-white rounded shadow flex flex-col justify-center items-center  p-4 hover:scale-105 hover:border-[1px] transition-transform duration-250 ease-in-out'>
          <h1 className=' text-[13px] text-gray-600 text-center font-semibold '>EARNING</h1>
          {/* <div className='grid grid-cols-2 gap-4 align-middle items-center'> */}
          {/* <p className=' text-[23px] font-extrabold text-yellow-500  '><BsBox2 size={28}/></p> */}
          <p className='text-center flex text-[23px] font-semibold'><span className='text-green-600'><BsCurrencyRupee size={28}/></span> {totalEarning}</p>
          {/* </div> */}
        </div>

      </div>


    <div className=" p-4 grid grid-cols-2 gap-4">
      <div className="bg-white p-2 rounded-xl shadow text-center flex flex-col justify-center items-center hover:scale-[1.02] hover:border-[1px] transition-transform duration-250 ease-in-out" >

      <h2 className="text-lg font-semibold mb-2">MONTHLY SALES</h2>
      <LineChart width={400} height={250} data={data} className='outline-none '>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <CartesianGrid stroke="#eee" strokeDasharray="5 5" />
        <Line type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={2} />
      </LineChart>
      </div>
      <div className="bg-white p-2 rounded-xl shadow text-center flex flex-col justify-center items-center hover:scale-[1.02] hover:border-[1px] transition-transform duration-250 ease-in-out">
      <h2 className="text-lg font-semibold mb-4">ORDER STATUS DISTRIBUTION</h2>
      <PieChart width={400} height={250}>
        <Pie
          data={orderData}
          cx="50%"
          cy="50%"
          innerRadius={30}
          outerRadius={100}
          dataKey="value"
          label
        >
          {orderData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>

    </div>
    </div>
  )
}

export default DashboardHome