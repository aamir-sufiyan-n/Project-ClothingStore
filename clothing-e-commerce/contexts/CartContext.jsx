import { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "./AuthContext"; 
import { useLocation } from "react-router-dom";


import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [CartItem, SetCartItem] = useState([]);
  const location = useLocation();
   const singleProduct = location.state?.product;
   const productsToCheckout = singleProduct ? [singleProduct] : CartItem;
    
  const {user}=useContext(AuthContext)
  
  const navigate=useNavigate();
  
  useEffect(() => {
    if (user?.id) {
      axios
        .get(`http://localhost:5000/users/${user.id}`)
        .then((res) => {
          SetCartItem(res.data.cart || []);
        })
        .catch((err) => console.error(" Error fetching cart:", err));
    } else {
      SetCartItem([]); 
    }
  }, [user]);

  const updateCart = async (updatedCart) => {
    if (!user?.id) return;
    try {
      await axios.patch(`http://localhost:5000/users/${user.id}`, {
        "cart": updatedCart,
      });
    } catch (err) {
      console.error("Error updating cart:", err);
    }
  };

  const AddToCart= async (product)=>{
    if(!user){
      toast.error("please sign in to use this feature ")
      return navigate("/signup")
    }
    let updatedCart;
    updatedCart = [...CartItem, {...product,quantity:1}];
    updateCart(updatedCart)
    SetCartItem(updatedCart)
    toast.success("Added to Cart ");
  }

  

  const removeFromCart = (id) => {
    let  updatedCart;
    updatedCart = CartItem.filter((item) => item.id !== id);
    updateCart(updatedCart);
    SetCartItem(updatedCart);
    toast.error("Removed from cart");
  };


const EmptyCart = async () => {
  let now= new Date()
  let updatedCart = [...CartItem];
  try {
    const { data: latestUser } = await axios.get(`http://localhost:5000/users/${user.id}`);

     const orderDate = now.toLocaleDateString(); // e.g. 9/18/2025
    const orderTime = now.toLocaleTimeString(); // e.g. 12:34:56 PM

   
    const OrderDetails = updatedCart.map(item => ({
      ...item,
      date: orderDate,
      time: orderTime,
      status: "pending",
    }));


    await axios.patch(`http://localhost:5000/users/${user.id}`, {
      orders: [...(latestUser.orders || []), ...OrderDetails],
    });
  } catch (err) {
    console.error("Error updating cart:", err);
  }
  updatedCart = [];
  updateCart(updatedCart);
  SetCartItem(updatedCart);
};
  



  const incrementQuantity = (id) => {
  const updatedCart = CartItem.map((item) =>
    item.id === id 
      ? { ...item, quantity:item.quantity + 1 } 
      : item
  );
  SetCartItem(updatedCart);
  updateCart(updatedCart);
};


  const decrementQuantity = (id) => {
  const updatedCart = CartItem
    .map((item) =>
      item.id === id 
        ? { ...item, quantity: Number(item.quantity ?? 0) - 1 } 
        : item
    )
    .filter((item) => item.quantity > 0);

  SetCartItem(updatedCart);
  updateCart(updatedCart);
};

  // const decrementQuantity = (id) => {
  //   const updatedCart = CartItem.map((item) =>item.id === id ? { ...item, quantity: Number(item.quantity  || 1) - 1 } : item)
  //   .filter((item) => item.quantity > 0); 
  //   SetCartItem(updatedCart);
  //   updateCart(updatedCart);
   
  // };

    const isInCart = (id) => {
  return cart.some((item) => item.id === id);
  
};



  return (
    <CartContext.Provider value={{CartItem,
     removeFromCart,
     isInCart,
     AddToCart,
     incrementQuantity,
     decrementQuantity,
     EmptyCart
     }}>
      {children}
    </CartContext.Provider>
  );
};