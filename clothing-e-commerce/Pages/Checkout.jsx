import { useLocation } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";
import Navtop from "../UI-components/Navtop";
import CheckoutForm from "../UI-components/CheckoutForm";

const Checkout = () => {
  const { CartItem } = useContext(CartContext);
  const location = useLocation();

  const singleProduct = location.state?.product;
  const productsToCheckout = singleProduct ? [singleProduct] : CartItem;
  
   const total = productsToCheckout.reduce((sum, item) => sum + item.price * item.quantity, 0);
   console.log(productsToCheckout,typeof(productsToCheckout))
  

  return (
    <>
    <Navtop textColor="text-black" cart="true" page="CHEKOUT"/>
    
    <div className=" grid grid-cols-2 p-4 gap-1 h-screen ">

    <div className="overflow-y-auto scrollbar-hide border p-3 ">

      
      {productsToCheckout.map((item, index) => (
        
        <div key={index}
        
        className="flex justify-between m-1 shadow-md hover:border-[1px] p-1">
          

          <div className="text-[13px] font-light flex gap-2">
          <img src={item.image} alt={item.description} width={50} />
            <ul>
              <li> <p>{item.description}</p></li>
              <li>Qty: {item.quantity}</li>
            </ul>
           
          </div>
          
          <h1>₹{item.quantity*item.price}</h1>
          
        </div>
        
      ))}
    </div>
    <div className="">
      <div className=" text-center">
    
      <CheckoutForm products={`${singleProduct ?"single":"cart"}`}/>
      </div>
      
    </div>

    </div>
    </>
  );
};

export default Checkout;