import React, {  useContext } from 'react'
import { AuthContext } from '../contexts/AuthContext'
import { Navigate } from 'react-router-dom'

const ProtectedRoutes = ({children}) => {
  const {user,isLoggedIn,loading}=useContext(AuthContext)

  if(loading){
    return <div>loading...</div>
  }
  if(!isLoggedIn||user.role=="admin"){
    return <Navigate to='/signup' replace />  
    }
    return children
}

export default ProtectedRoutes