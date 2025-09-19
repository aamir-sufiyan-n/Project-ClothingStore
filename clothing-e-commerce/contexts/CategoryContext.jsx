import React, {  createContext, useContext, useState } from 'react'

const CategoryContext=createContext()
const  CategoryProvider= ({children}) => {
    const[Category,SetCategory]=useState(null)
  return (
    <>
    <CategoryContext.Provider value={{Category,SetCategory}}>
        {children}
    </CategoryContext.Provider>
    </>
  )
}
export const useCategory=()=>{
    return useContext(CategoryContext)
}

export default CategoryProvider