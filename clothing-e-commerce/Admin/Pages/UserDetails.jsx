import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Button from '@mui/material/Button';
import { MdOutlineDeleteOutline } from "react-icons/md";//delete
import { Link } from 'react-router-dom';
import { confirmAlert } from "react-confirm-alert";
import "react-confirm-alert/src/react-confirm-alert.css";


const UserDetails = () => {

  const [Users,SetUsers]=useState([])

  useEffect(()=>{

    const fetchData= async ()=>{
      try{
        const res=await axios.get('http://localhost:5000/users')
        SetUsers(res.data)
      }
      catch(error){
        console.error(error)
      }
    }
    fetchData()
  },[])




 const handleClick = (item) => {
  confirmAlert({
    title: "DELETE USER?",
    message: "Are you sure to delete this user?",
    buttons: [
      {
        label: "Yes",
        onClick: () => {
          axios
            .delete(`http://localhost:5000/users/${item.id}`)
            .then(() => {
              SetUsers((prev) => prev.filter((u) => u.id !== item.id));
            })
            .catch((error) => console.error(error));
        },
      },
      {
        label: "No",
        
      },
    ],
  });
};



  
  return (
    <>
    <div className=' border-[1px] rounded  w-full flex flex-col items-center h-screen p-4'>
      <p className='text-[20px] text-center font-extrabold underline '>USERS DETAILS</p>
      <div className='grid grid-cols-4 grid-rows-1 w-full   p-1 px-5 m-1 text-center font-bold text-15 '>
          <p>USER ID</p>
          <p>NAME</p>
          <p>E-MAIL</p>
          <p>ROLE</p>
        </div>
      {Users.filter((user)=>user.role!=="admin").map((item)=>{

        return(<div key={item.id} className='grid grid-cols-4 grid-rows-1 w-full rounded-xl
         bg-gray-100 p-1 px-5 m-1 text-center text-[13px] hover:bg-gray-200
          transition-all ease-in-out duration-250'>

          <p >{item.id}</p>
          <p>{item.name}</p>
          <p>{item.email}</p>
          {/* <p>{item.role}</p> */}
          <div className='flex gap-1 justify-center'>
            <div>
            <button onClick={async()=>{
              try{
                await axios.patch(`http://localhost:5000/users/${item.id}`, {role:"user"})
                SetUsers((prev) =>
                  prev.map((u) =>
                    u.id === item.id ? { ...u, role: "user" } : u ));
                }
                  catch(error){
                     console.errroe(error)
                 }
              
              }} className={`rounded-l-md px-2 p-[1px] ${item.role=="user"?"bg-green-400 text-green-900 border-[1px] border-r-0 ":" border-[1px] border-r-0 bg-gray-200 text-green-600"}`}>user</button>
            <button onClick={async()=>{
              try{
                await axios.patch(`http://localhost:5000/users/${item.id}`, {role:"suspended"})
                SetUsers((prev) =>
                  prev.map((u) =>
                    u.id === item.id ? { ...u, role: "suspended" } : u ));
              }
              catch(error){
                console.errroe(error)
              }
              
              }} 
              
            className={`rounded-r-md  px-2 p-[1px] ${item.role=="suspended"?"bg-red-300 text-red-800 border-[1px] border-l-0 ":"bg-gray-200 text-red-600 border-l-0 border-[1px]"}`}>
            suspend</button>
            </div>
           <button onClick={()=>handleClick(item)}
              className='p-1 cursor-pointer  hover:bg-red-400 rounded-full transition-all ease-in-out duration-300'>
                                <Link title='delete user'><MdOutlineDeleteOutline size={15}/></Link>
                                
           </button>
           
          </div>
      
        </div>)
      })}

    </div>
    {/* <ul className='flex justify-between rounded-xl bg-gray-300 p-1 px-5 my-1'>
          <li>{item.id}</li>
          <li>{item.name}</li>
          <li>{item.email}</li>
          <li>{item.role}</li>
        </ul> */}
    
    </>
  )
}

export default UserDetails