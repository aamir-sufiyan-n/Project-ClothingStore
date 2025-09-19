import axios from 'axios'
import React, { useEffect, useState } from 'react'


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


  
  return (
    <>
    <div>
      {Users.filter((user)=>user.role!=="admin").map((item)=>{

        return(<ul className='flex justify-between'>
          <li>{item.name}</li>
          <li>{item.email}</li>
          <li>{item.role}</li>
        </ul>)
      })}

    </div>
    
    </>
  )
}

export default UserDetails