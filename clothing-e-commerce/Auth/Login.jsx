

import React from "react";
import axios from "axios";




import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { Link,useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import { useContext } from "react";

const Login = () => {

 const navigate = useNavigate();
 const {login,isLoggedIn} = useContext(AuthContext);

  const validationSchema = Yup.object({
  
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  password: Yup.string()
    .matches(/[0-9]/, "Must contain at least one number")
    .matches(/^[a-zA-Z0-9]+$/, "Only alphabets and numbers allowed")
    .min(5, "Password must be at least 5 characters")
    .required("Password is required"),
});


  return (
    <>
    <div className='grid md:grid-cols-2 grid-cols-1'>
    {!isLoggedIn &&(<div className='  p-5 bg-white   flex justify-center flex-col items-center  h-full' >
       <Link to="/" title="home"><h1 className=' cursor-pointer text-6xl font-extrabold z-10 m-5 mb-10'>MUSE</h1></Link>

      <div className=' z-10 p-5 bg-white flex justify-center  flex-col items-center rounded-lg h-full '>
      <Formik
        initialValues={{
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
        }}
        validationSchema={validationSchema}

          onSubmit={async (values, { resetForm }) => {
              try {

                const res = await axios.get(
                  `http://localhost:5000/users?email=${values.email}&password=${values.password}`
                );
                const user=res.data

                if ((user.length > 0)&&(user[0].role!=="suspended")) {
                  toast.success("Login Successful ");
                  localStorage.setItem("user", JSON.stringify({ ...user[0]}));
                  login({ ...user[0]});
                  resetForm();
                  console.log(user[0].role)

                  if(user[0].role=="user")
                    return navigate("/Allproducts")
                  
                  else return navigate("/dashboard")

                }
                else if(user[0].role=="suspended"){
                  toast.error("your account is suspended")
                  return navigate('/')
                }
                else if((user.length <= 0))
                {
                toast.error("No account found  Please signup first!");
                navigate("/signup")}

              } catch (error) {
                toast.error("Something went wrong, try again ");
              }
            }}
        
        
      >
        
          <Form className="space-y-4">
            {/* Name */}
            
            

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

            

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-2 bg-amber-500 cursor-pointer   text-white rounded-lg hover:bg-amber-600 transition-colors"
            >
              log back in
            </button>
            <p className='text-[13px]'>dont have an account?<Link to="/Signup"><span className='text-blue-400'>sign up</span></Link></p>
        </Form>
        
      </Formik>
    </div>
    </div>)}
    {isLoggedIn&&( <div className="  p-5 bg-white   flex justify-center flex-col items-center  h-full">
      <Link to="/" title="home"><h1 className=' cursor-pointer text-6xl font-extrabold z-10 m-5 mb-10'>MUSE</h1></Link>
      <h1 className="text-[18px] font-bold">welcome!</h1>
      <p className="text-[18px] font-bold">continue shopping</p>
      <Link to="/AllProducts"><button className='button mt-5 scale-105 hover:scale-110 transition-all ease-in-out duration-100 cursor-pointer'>SHOP NOW</button></Link>
    </div>)}
   
    
    <div>
             <img src="https://images.pexels.com/photos/9565890/pexels-photo-9565890.jpeg" alt="image" className=' hidden md:block w-full h-screen object-cover object-[25%_90%]' />
         </div>
    </div>
    </>
  )
}

export default Login





























// import React, { useContext } from "react";
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { AuthContext } from "../Context/AuthContext";
// import toast from "react-hot-toast";
// import EmailIcon from "@mui/icons-material/Email";
// import LockIcon from '@mui/icons-material/Lock';

// const Login = () => {
//   const navigate = useNavigate();
//   const { login } = useContext(AuthContext);

//   return (
//     <div className="absolute inset-0 bg-[url('src/assets/user/bg4.jpg')] bg-cover bg-center flex items-center justify-center px-4">
//       <div className="relative bg-white p-6 sm:p-8 rounded-2xl shadow-xl w-full max-w-sm
//                      bg-cover bg-center">
//         <div className="absolute inset-0 bg-gray-400/20 rounded-2xl"></div>

//         <div className="relative z-10">
//           <div className="flex justify-center mb-4">
//             <img
//               src="src/assets/logo/Home4u-logo.png"
//               alt="Login"
//               className="w-16 h-16 object-contain rounded-4xl"
//             />
//           </div>

//           <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-600 mb-4">
//             Login
//           </h2>

//           <Formik
//             initialValues={{ email: "", password: "" }}
//             validate={(values) => {
//               const errors = {};
//               if (!values.email) {
//                 errors.email = "Email is required";
//               } else if (!/\S+@\S+\.\S+/.test(values.email)) {
//                 errors.email = "Enter a valid email";
//               }
//               if (!values.password) {
//                 errors.password = "Password is required";
//               }
//               return errors;
//             }}
            // onSubmit={async (values, { resetForm }) => {
            //   try {

            //     const res = await axios.get(
            //       http://localhost:5000/users?email=${values.email}&password=${values.password}
            //     );

            //     if (res.data.length > 0) {
            //       toast.success("Login Successful ");
            //       localStorage.setItem("user", JSON.stringify({ ...res.data[0], role: "user" }));
            //       login({ ...res.data[0], role: "user" });
            //       resetForm();
            //       return navigate("/");
            //     }

            //     toast.error("Dont have an account? Please signup first!");

            //   } catch (error) {
            //     toast.error("Something went wrong, try again ");
            //   }
            // }}
          // >
//             {() => (
//               <Form className="space-y-4 relative z-10">
//                 <div>
//                   <div className="flex items-center border rounded-lg px-3 focus-within:ring-2 focus-within:ring-gray-400">
//                     <EmailIcon className="text-gray-400 mr-2 scale-80" />
//                     <Field
//                       type="email"
//                       name="email"
//                       placeholder="Email"
//                       className="w-full py-2 outline-none" />
//                   </div>
//                   <ErrorMessage
//                     name="email"
//                     component="p"
//                     className="text-red-500 text-sm mt-1"
//                   />
//                 </div>

//                 <div>
//                   <div className="flex items-center border rounded-lg px-3 focus-within:ring-2 focus-within:ring-indigo-400">
//                     <LockIcon className="text-gray-400 mr-2 scale-80" />
//                     <Field
//                       type="password"
//                       name="password"
//                       placeholder="Password"
//                       className="w-full py-2 outline-none"
//                     />
//                   </div>
//                   <ErrorMessage
//                     name="password"
//                     component="p"
//                     className="text-red-500 text-sm mt-1"
//                   />
//                 </div>

//                 <button
//                   type="submit"
//                   className="w-full py-2 bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-lg shadow-lg hover:opacity-90 transition-all"
//                 >
//                   Login
//                 </button>
//               </Form>
//             )}
//           </Formik>

//           <p className="text-sm text-center mt-4 text-gary-600 relative z-10">
//             Don’t have an account?{" "}
//             <Link to="/signup">
//               <span className="text-gary-700 font-medium cursor-pointer hover:underline">
//                 Sign Up
//               </span>
//             </Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;*/}