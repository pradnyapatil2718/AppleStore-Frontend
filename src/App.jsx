
import { BrowserRouter, Routes, Route } from "react-router-dom"

import { AuthProvider } from "./components/AuthContext"
import CartProvider from "./components/CartContext"

import Login from "./components/Login"
import Home from "./components/Home"
import PrivateRoute from "./components/PrivateRoute"
import Dashboard from "./components/Dashboard"
import Admin from "./components/Admin"

import CategoryIndex from "./Category/CategoryIndex"
import CreateCategory from "./Category/CategoryInsert"
import CategoryUpdate from "./Category/CategoryUpdate"

import CustomerIndex from "./Customer/CustomerIndex"
import CustomerUpdate from "./Customer/CustomerUpdate"
import CustomerInsert from "./Customer/CustomerInsert"

import ProductInsert from "./Product/ProductInsert"
import ProductIndex from "./Product/ProductIndex"
import ProductUpdate from "./Product/ProductUpdate"

import OrderIndex from "./Orders/OrderIndex"
import OrderInsert from "./Orders/OrderInsert"
import Orderupdate from "./Orders/OrderUpdate"

import OrderDetailIndex from "./OrderDetails/OrderDetailIndex"
import OrderDetailInsert from "./OrderDetails/OrderDetailInsert"
import OrderDetailUpdate from "./OrderDetails/OrderDetailUpdate"

import PaymentIndex from "./Payment/PaymentIndex"
import PaymentUpdate from "./Payment/PaymentUpdate"

import CartIndex from "./Cart/CartIndex"
import CartInsert from "./Cart/CartInsert"
import CartUpdate from "./Cart/CartUpdate"

import SearchAll from "./Search/SearchAll"
import Details from "./Search/Details"
import CartItem from "./Search/CartItem"
import Payment from "./Search/Payment"

import Signup from "./components/Signup"
import Invoice from "./components/Invoice"

import AdminDashboard from "./Admin/AdminDashboard"
import Chatbot from "./components/Chatbot"

function App() {

    return (
        <BrowserRouter>
            <AuthProvider>
                <CartProvider>
                    <Chatbot/>
                    <Routes>

                        <Route path="/" element={<Home />} />
                        <Route path="/admin" element={<Admin />} />
                       
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />

                        <Route path="/searchAll" element={<SearchAll />} />
                        <Route path="/details/:id" element={<Details />} />
                        <Route path="/cartitem" element={<CartItem />} />

                        <Route
                            path="/payment/:custId/:grandTotal"
                            element={<Payment />}
                        />

                        <Route
                            path="/invoice/:orderID"
                            element={<Invoice />}
                        />

                        <Route element={<PrivateRoute />}>

                            <Route path="/dashboard" element={<Dashboard />}>
                                <Route index element={<AdminDashboard />} />

                                <Route path="category" element={<CategoryIndex />} />
                                <Route path="category/insert" element={<CreateCategory />} />
                                <Route path="category/update/:id" element={<CategoryUpdate />} />

                                <Route path="customer" element={<CustomerIndex />} />
                                <Route path="customer/insert" element={<CustomerInsert />} />
                                <Route path="customer/update/:id" element={<CustomerUpdate />} />

                                <Route path="product" element={<ProductIndex />} />
                                <Route path="product/insert" element={<ProductInsert />} />
                                <Route path="product/update/:id/:flag" element={<ProductUpdate />} />

                                <Route path="order" element={<OrderIndex />} />
                                <Route path="order/insert" element={<OrderInsert />} />
                                <Route path="order/update/:id" element={<Orderupdate />} />

                                <Route path="orderdetail" element={<OrderDetailIndex />} />
                                <Route path="orderdetail/insert" element={<OrderDetailInsert />} />
                                <Route path="orderdetail/update/:id" element={<OrderDetailUpdate />} />

                                <Route path="payment" element={<PaymentIndex />} />
                                <Route path="payment/update/:id" element={<PaymentUpdate />} />

                                <Route path="cart" element={<CartIndex />} />
                                <Route path="cart/insert" element={<CartInsert />} />
                                <Route path="cart/update/:id" element={<CartUpdate />} />

                            </Route>
                        </Route>
                    </Routes>
                </CartProvider>
            </AuthProvider>
        </BrowserRouter>
    )
}

export default App
