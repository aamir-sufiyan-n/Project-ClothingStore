import React, { useContext } from 'react'
import { AuthContext } from '../contexts/AuthContext'
import { Navigate } from 'react-router-dom'

const AdminRoute = ({children}) => {
    const{user,loading}=useContext(AuthContext)
    if(loading)
    {
      return <div>...loading</div>
    }
    console.log(user)
  if(user?.role!=="admin"){
     return <Navigate to="/" replace />
  }
  return children
}

export default AdminRoute