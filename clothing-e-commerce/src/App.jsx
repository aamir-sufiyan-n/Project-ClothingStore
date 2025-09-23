import { Toaster } from 'react-hot-toast';
import Login from "../Auth/Login"
import Signin from "../Auth/Sign-in"
import Home from "../Pages/Home"
import { Route,Routes } from "react-router-dom"
import { AuthProvider } from '../contexts/AuthContext';
import ProductsAll from '../Pages/products category/ProductsAll';
import { WishlistProvider } from '../contexts/WishlistContext';

import ProductDetails from '../Pages/ProductDetails';
import CategoryProvider from '../contexts/CategoryContext';
import WishlistPage from '../Pages/WishlistPage';
import { Cart } from '../Pages/Cart';
import { CartProvider } from '../contexts/CartContext';
import Checkout from '../Pages/Checkout';

import PublicRoutes from '../Protectors/PublicRoutes';
import ProtectedRoutes from '../Protectors/ProtectedRoutes';
import Orders from '../Pages/Orders';
import AdminRoute from '../Protectors/AdminRoutes';
import AdminDashboard from '../Admin/Pages/Dashboard';
import UserDetails from '../Admin/Pages/UserDetails';
import DashboardHome from '../Admin/Pages/DashboardHome';
import ProductManagemengt from '../Admin/Pages/ProductManagemengt';
import EditProduct from '../Admin/Pages/EditProduct';
import AddProduct from '../Admin/Pages/AddProduct';
import AdminOrders from '../Admin/Pages/AdminOrders';



function App() {
  return (
  <>
  <AuthProvider>
    <CartProvider>
    <WishlistProvider>
      <CategoryProvider>
      <Toaster position="bottom-right"  reverseOrder={false}/>
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path='/Login' element={<PublicRoutes><Login/></PublicRoutes>}/>
            <Route path='/Signup' element={<PublicRoutes><Signin/></PublicRoutes>}/>
            <Route path='/AllProducts' element={<ProductsAll/>}/>
            <Route path='/product/:id' element={<ProductDetails/>}/>
            <Route path='/wishlist' element={<ProtectedRoutes><WishlistPage/></ProtectedRoutes>}/>
            <Route path='/cart' element={<ProtectedRoutes><Cart/></ProtectedRoutes>}/>
            <Route path='/checkout' element={<ProtectedRoutes><Checkout/></ProtectedRoutes>}/>
            <Route path='/orders' element={<ProtectedRoutes><Orders/></ProtectedRoutes>}/>


           <Route path='/dashboard' element={<AdminRoute><AdminDashboard/></AdminRoute>}>
              <Route index element={<DashboardHome />} />   
              <Route path="userdetails" element={<UserDetails/>}/>
              <Route path="Products" element={<ProductManagemengt/>}/>
              <Route path="products/:id" element={<EditProduct/>}/>
              <Route path="add" element={<AddProduct/>}/>
              <Route path="orders" element={<AdminOrders/>}/>
          </Route>


          </Routes>
          </CategoryProvider>
      </WishlistProvider>   
      </CartProvider> 
  </AuthProvider>
  
  </>
   
  )
}

export default App
