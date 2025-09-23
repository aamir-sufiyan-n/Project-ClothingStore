import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { useContext } from "react";
import { useLocation } from "react-router-dom";
import { CartContext } from "../contexts/CartContext";
import { AuthContext } from "../contexts/AuthContext";
import axios from "axios";
import { Navigate,useNavigate } from "react-router-dom";

const CheckoutForm = ({products="cart"}) => {
   const{user}=useContext(AuthContext)
  const initialValues = {
    name: user?.name||"",
    phone: "",
    country:"india",
    state: "kerala",
    district: "",
    address: "",
    payment: "cod",
    Date: new Date().toLocaleDateString() ,
    Time: new Date().toLocaleTimeString() 
  };

  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    phone: Yup.string()
      .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
      .required("Phone is required"),
    state: Yup.string().required("State is required"),
    district: Yup.string(),
    country:Yup.string().required("country is required"),
     address: Yup.string().required("Address is required"),
    payment: Yup.string().required("Choose a payment method"),
  });
  const navigate=useNavigate()

 
  const {EmptyCart}=useContext(CartContext)

const { CartItem } = useContext(CartContext);
  const location = useLocation();

  const singleProduct = location.state?.product;
  
  const productsToCheckout = singleProduct ? [singleProduct] : CartItem;
  
   const total = productsToCheckout.reduce((sum, item) => sum + item.price * item.quantity, 0);


   const handleSubmit = async (values, { setSubmitting, resetForm }) => {
  try { 
     let res=await axios.patch(`http://localhost:5000/users/${user.id}`, {
        "user details": values,
      });
   
    toast.success("order placed!");
    resetForm();
    {{products=="cart"&&EmptyCart()}}  
    {{products=="single"&&buyNow()}}
    return navigate("/orders")
  } catch (error) {
    console.error(error);
    toast.error("failed to place order");
  } finally {
    setSubmitting(false);
  }
};

const buyNow = async () => {
  let now = new Date();
  try {
    if (!user) {
      toast.error("Please sign in first!");
      return navigate("/signup");
    }

    
  const totalPrice = singleProduct.price
  const newOrder = {
    
    total: totalPrice,
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString(),
    userId: user.id
  };
  await axios.post("http://localhost:5000/OrderData", newOrder);




    const productDetails = {
      ...singleProduct,
      date: now.toLocaleDateString(), 
      time: now.toLocaleTimeString(), 
      status: "pending", 
    };

    const updatedOrders = [...(user.orders || []), productDetails];

    await axios.patch(`http://localhost:5000/users/${user.id}`, {
      orders: updatedOrders,
    });

    console.log("SINGLE PRODUCT:", singleProduct, typeof singleProduct);
    toast.success("Order placed!");
    navigate("/orders");
  } catch (error) {
    console.error(error);
    toast.error("Failed to place order");
  }
};


  return (
    <>
    
    <Formik
    
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      <Form className="flex flex-col gap-2 max-w-md mx-auto p-3 border-[1px]  m-2">
        <div className="flex justify-start">
        <h1>TOTAL= </h1>
        <p className="font-bold text-[15px]"> {total}/-</p>
      </div>
        <h2 className="text-xl font-semibold">CHECKOUT DETAILS</h2>

        <ErrorMessage name="name" component="div" className="text-red-500 text-[10px] text-start" />
        <Field name="name" placeholder="Enter fullname.." className="border p-1 rounded" />

        <ErrorMessage name="phone" component="div" className="text-red-500 text-[10px] text-start" />
        <Field name="phone" placeholder="Enter Phone number.." className="border p-1 rounded" />

        <ErrorMessage name="country" component="div" className="text-red-500 text-[10px] text-start"/>
        <Field name="country" placeholder="Country" className="border p-1 rounded"/>
        <div className="flex justify-start gap-[150px]">
          <ErrorMessage name="state" component="div" className="text-red-500 text-[10px]" />
        <ErrorMessage name="district" component="div" className="text-red-500 text-[10px] text-start" />
        </div>
      <div className="flex  justify-between gap-1">
        <Field name="state" placeholder=" State.." className="border p-1 rounded w-full" />

        <Field name="district" placeholder="District.." className="border p-1 rounded w-full" />
      </div>
        
        <ErrorMessage name="address" component="div" className="text-red-500 text-[10px] text-start" />
        <Field as="textarea" name="address" placeholder="Address" className="border p-1 rounded" />

        <Field name="landmark" placeholder="Landmark (Optional)" className="border p-1 rounded" />



          <div>
            
          </div>
       
        <div className="flex gap-3 flex-col justify-center items-center">
          <h1 >PAYMENT METHOD</h1>
          <div className="flex gap-2">
    {[
      { value: "cod", label: "COD" },
      { value: "upi", label: "UPI" },
      { value: "card", label: "CARD" },
    ].map((opt) => (
      <Field name="payment" key={opt.value}>
        {({ field, form }) => (
          
          <button
            type="button"
            onClick={() => form.setFieldValue("payment", opt.value)}
            className={`px-2 py-1 rounded-lg 
              ${form.values.payment === opt.value? "bg-amber-500 text-black  ": "bg-gray-300 hover:bg-gray-200 text-black "}`} >
            {opt.label}
          </button>
        )}
      </Field>
    ))}
    </div>
  </div>


        <button type="submit" className="bg-amber-500 text-white p-2 rounded hover:bg-amber-600 transition-all ease-in-out">
          PLACE ORDER
        </button>
      </Form>
    </Formik>
    </>
  );
};

export default CheckoutForm;