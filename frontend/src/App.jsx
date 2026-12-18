import React, { useEffect } from 'react'

import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Components/Home';
import Header from './Components/layout/Header';
import Footer from './Components/layout/Footer';
import Menu from "./Components/Menu"
import { loadUser } from './redux/actions/userActions';
import { fetchCartItems } from './redux/actions/cartActions';
import store from './redux/store';
import { useSelector } from 'react-redux';
import Login from "./Components/user/Login"
import Register from "./Components/user/Register"
import Profile from "./Components/user/Profile"
import UpdateProfile from "./Components/user/UpdateProfile"
import UpdatePassword from "./Components/user/UpdatePassword"
import ForgotPassword from "./Components/user/ForgotPassword"
import NewPassword from "./Components/user/NewPassword"

import { ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import Cart from './Components/cart/Cart';

import OrderSuccess from "./Components/cart/OrderSuccess"
import ListOrders from "./Components/order/ListOrders"
import OrderDetails from "./Components/order/OrderDetails"

function App() {
  const { isAuthenticated } = useSelector((state) => state.user);

  useEffect(() => {
    store.dispatch(loadUser());
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      store.dispatch(fetchCartItems());
    }
  }, [isAuthenticated]);
 
  return (
    <>
    <ToastContainer/>
       <Router>
        <div className='App'>
          <Header/>
          <div className='container container-fluids'>
            <Routes>
              <Route path='/' element={<Home/>} exact/>
              <Route path="/eats/stores/search/:keyword" element={<Home/>} exact/>
              <Route path="/eats/stores/:id/menus" element={<Menu/>}/>

              {/* user */}
              <Route path="/users/login" element={<Login/>}/>
              <Route path="/users/signup" element={<Register/>}/>
              <Route path="/users/me" element={<Profile/>}/>
              <Route path="/users/me/update" element={<UpdateProfile/>}/>
              <Route path="/users/password/update" element={<UpdatePassword/>}/>
              <Route path="/users/forgetPassword" element={<ForgotPassword/>}/>
              <Route path="/users/resetPassword/:token" element={<NewPassword/>}/>

              {/* cart */}
              <Route path="/cart" element={<Cart/>}/>

              {/* order */}
              <Route path="/success" element={<OrderSuccess/>}/>
              <Route path="/eats/orders/me/myOrders" element={<ListOrders/>}/>
              <Route path="/eats/orders/:id" element={<OrderDetails/>}/>
            </Routes>
          </div>
          <Footer/>
        </div>
       </Router>
    </>
  )
}

export default App
