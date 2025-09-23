import React, { useContext, useState } from "react";
import axios from "axios";


import Navtop from '../UI-components/Navtop'
import Footer from '../UI-components/Footer'
import { Link,useNavigate } from 'react-router-dom'
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { AuthContext } from "../contexts/AuthContext";



const Signin = () => {
  const {login}=useContext(AuthContext)
  const navigate=useNavigate();
  // const[TheUser,SetTheUser]=useState({})
  const validationSchema = Yup.object({
  name: Yup.string()
    .trim("name mumst be alphabets")
    .strict(true)
    .matches(/^(?!\s*$).+/)
    .min(2, "Name must be at least 2 characters"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  password: Yup.string()
    .matches(/[0-9]/, "Must contain at least one number")
    .matches(/^[a-zA-Z0-9]+$/, "Only alphabets and numbers allowed")
    .min(5, "Password must be at least 5 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords must match")
    .required("please re-enter your password"),
});

const handleSubmit = async (values, { setSubmitting, resetForm }) => {
  try {
    const { confirmPassword, ...userData } = values; 
    const UserDataRoles={
      ...userData,

      role:`${(userData.email=="admin@gmail.com"&& userData.password=="098765")?"admin":"user"}`
    }
    const res = await axios.post("http://localhost:5000/users", UserDataRoles);
    
    toast.success("User saved successfully!");
    login(res.data)
    resetForm();
    (UserDataRoles.role=="user")?( navigate("/AllProducts")):(navigate("/dashboard"))
    console.log(UserDataRoles.role)
  } catch (error) {
    console.error(error);
    toast.error("Error saving user");
  } finally {
    setSubmitting(false);
  }
};


  return (
    <>
     <div className=" h-[700px] w-full "style={{
      backgroundImage:"url('https://images.pexels.com/photos/9566422/pexels-photo-9566422.jpeg')",
      backgroundSize:"cover",
      backgroundPosition:"top",
      backgroundColor: "rgba(0,0,0,0.5)",
      backgroundBlendMode: "darken"
    }}>
    <Navtop textColor="text-white" cart="false"/>
    
    <div className='grid absolute inset-0  grid-cols-2 place-items-center place-content-center  ' >

      <div className=' z-10 p-5 bg-white flex justify-center  flex-col items-center rounded-lg h-full '>
      <Formik
        initialValues={{
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        
          <Form className="space-y-4">
            {/* Name */}
            <div>
            <ErrorMessage
                name="name"
                component="div"
                className="text-red-500 text-[10px]"
                
              />
            <div className=' px-2 group focus-within:border-black flex justify-center items-center border border-gray-300 rounded-lg hover:border-black'>
              <label className="block mb-1 font-medium">Name:</label>
              <Field
                name="name"
                type="text"
                placeholder="Enter your name..."
                className="w-full px-4 py-1 outline-none text-[13px]"
              />
            </div>
            </div>
            

            {/* Email */}
            <div>
            <ErrorMessage
                name="email"
                component="div"
                className="text-red-500 text-[10px]"
              />
            <div className=' px-2 group focus-within:border-black flex justify-center items-center border border-gray-300 rounded-lg hover:border-black'>
              <label className="block mb-1 font-medium">Email:</label>
              <Field
                name="email"
                type="email"
                placeholder="Enter your e-mail..."
                className="w-full px-4 py-1 outline-none text-[13px]"
              />
              
            </div>
            </div>

            {/* Password */}
            <div>
              <ErrorMessage
                name="password"
                component="div"
                className="text-red-500 text-[10px]"
              />
            <div className=' px-2 group focus-within:border-black flex justify-center items-center border border-gray-300 rounded-lg hover:border-black'>
              <label className="block mb-1 font-medium">Password:</label>
              <Field
                name="password"
                type="password"
               className="w-full px-4 py-1 outline-none text-[13px]"
               placeholder="Enter a password..."
               
              />
            </div>
            </div>

            {/* Confirm Password */}
            <div>

            <ErrorMessage
                name="confirmPassword"
                component="div"
                className="text-red-500 text-[10px]"
              />
            <div className=' px-2 group focus-within:border-black flex justify-center items-center border border-gray-300 rounded-lg hover:border-black'>
              <label className="block mb-1 font-medium">Confirm:</label>
              <Field
                name="confirmPassword"
                type="password"
                placeholder="Re-enter  passworrd"
                className="w-full px-4 py-1 outline-none text-[13px]"
              />
              
            </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-2 bg-amber-500 cursor-pointer   text-white rounded-lg hover:bg-amber-600 transition-colors"
            >
              create an account
            </button>
            <p className='text-[13px]'>already have an account?<Link to="/login"><span className='text-blue-400'>login</span></Link></p>
        </Form>
        
      </Formik>
    </div>
    <div className='flex justify-center items-center flex-col'>
             <h1 className='lg:text-7xl md:text-6xl  block font-extrabold text-white'>Wear <span className='text-amber-500'>Confidence,</span></h1>
            <h1 className='lg:text-5xl md:text-4xl  block font-extrabold text-white'>grab yours now.</h1>
        </div>
    </div>
    </div>
    <Footer/>
    
    
    
    </>
  )
}

export default Signin