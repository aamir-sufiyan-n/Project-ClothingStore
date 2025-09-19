import { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "./AuthContext"; 


import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
    
  const {user}=useContext(AuthContext)
  const [wishlist, setWishlist] = useState([]);
  const navigate =useNavigate()
  
  
  useEffect(() => {
    if (user?.id) {
      axios
        .get(`http://localhost:5000/users/${user.id}`)
        .then((res) => {
          setWishlist(res.data.wishlist || []);
        })
        .catch((err) => console.error(" Error fetching wishlist:", err));
    } else {
      setWishlist([]); 
    }
  }, [user]);

  const updateWishlist = async (updatedWishlist) => {
    if (!user?.id) return;
    try {
      await axios.patch(`http://localhost:5000/users/${user.id}`, {
        "wishlist": updatedWishlist,
      });
    } catch (err) {
      console.error("Error updating wishlist:", err);
    }
  };

  const toggleWishlist = async (product) => {
    if (!user) {
      toast.error("please login to use this feature");
      return navigate('/signup')
      
    }

    let updatedWishlist;
    if (wishlist.find((item) => item.id === product.id)) {
      updatedWishlist = wishlist.filter((item) => item.id !== product.id);
      toast.error("Removed from wishlist")
      
    } else {
      updatedWishlist = [...wishlist, product];
      toast.success("Added to wishlist ");
    }
    setWishlist(updatedWishlist);
    updateWishlist(updatedWishlist);
  };

  const removeFromWishlist = (id) => {
    const updatedWishlist = wishlist.filter((item) => item.id !== id);
    setWishlist(updatedWishlist);
    updateWishlist(updatedWishlist);
    toast.error("Removed from wishlist");
  };


  return (
    <WishlistContext.Provider value={{wishlist, toggleWishlist, removeFromWishlist}}>
      {children}
    </WishlistContext.Provider>
  );
};