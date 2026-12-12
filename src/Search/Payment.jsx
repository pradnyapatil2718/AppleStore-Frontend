import { useContext, useState } from "react"
import { AuthContext } from "../components/AuthContext"
import { CartContext } from "../components/CartContext"
import { useNavigate, useParams } from "react-router-dom"
import { useForm } from "react-hook-form"
import axios from "axios"
import Navbar from "../components/Navbar"
import API_BASE_URL from "../Config"
import {
    FaCreditCard,
    FaWallet,
    FaMoneyBillWave,
    FaUniversity,
    FaLock,
    FaCheckCircle
} from "react-icons/fa"

function Payment() {
    let API_URL = `${API_BASE_URL}/api/payment/2/`
    let Cart_URL = `${API_BASE_URL}/api/cart/`
    let Order_API_URL = `${API_BASE_URL}/api/orders/`
    let OrderDetails_API_URL = `${API_BASE_URL}/api/orderdetails/`

    let { custId: routeCustId, grandTotal: totalParam } = useParams()
    let { custId, isLogin, isAdmin } = useContext(AuthContext)

    let {
        cart,
        products,
        loading: cartLoading,
        error: cartError,
        subtotal,
        gst,
        grandTotal,
        saveCart,
        clearCart
    } = useContext(CartContext)

    let navigate = useNavigate()

    let [error, setError] = useState("")
    let [loading, setLoading] = useState(false)
    let [selectedPayment, setSelectedPayment] = useState("")

    let {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm()

    let today = () => {
        let date = new Date()
        let year = date.getFullYear()
        let month = String(date.getMonth() + 1).padStart(2, "0")
        let day = String(date.getDate()).padStart(2, "0")

        return `${year}-${month}-${day}`
    }

    let insertPayment = async (data) => {
        if (!isLogin || !custId || isAdmin) {
            setError("Please login with your customer account.")
            navigate("/login")
            return
        }

        if (Number(routeCustId) !== Number(custId)) {
            setError("Customer account does not match.")
            return
        }

        if (cartLoading) {
            setError("Please wait while cart data is loading.")
            return
        }

        if (!cart || cart.length === 0) {
            setError("Your cart is empty.")
            return
        }

        if (!Number.isFinite(grandTotal) || grandTotal <= 0) {
            setError("Invalid order total.")
            return
        }

        let calculatedTotal = Number((subtotal + gst).toFixed(2))

        if (Math.abs(calculatedTotal - Number(totalParam)) > 0.01) {
            setError("Cart total has changed. Please return to your cart.")
            return
        }

        let token = localStorage.getItem("access")

        if (!token) {
            setError("Customer authentication token not found. Please login again.")
            navigate("/login")
            return
        }

        let headers = {
            Authorization: `Bearer ${token}`
        }

        setLoading(true)
        setError("")

        try {
            await saveCart()

            let productTotals = {}

            for (let cartItem of cart) {
                let product = products.find(
                    item => Number(item.ProductId) === Number(cartItem.ProductId)
                )

                if (!product) {
                    throw new Error("Product not found.")
                }

                if (!Number.isInteger(Number(cartItem.Quantity)) || Number(cartItem.Quantity) < 1) {
                    throw new Error("Invalid product quantity.")
                }

                if (!productTotals[product.ProductId]) {
                    productTotals[product.ProductId] = {
                        product: product,
                        quantity: 0
                    }
                }

                productTotals[product.ProductId].quantity += Number(cartItem.Quantity)
            }

            for (let key of Object.keys(productTotals)) {
                let selected = productTotals[key]

                if (Number(selected.product.Quantity) < selected.quantity) {
                    throw new Error(
                        `${selected.product.ProductName} has insufficient stock.`
                    )
                }
            }

            let paymentDate = today()

            let orderRes = await axios.post(
                Order_API_URL,
                {
                    CustomerId: custId,
                    OrderDate: paymentDate,
                    TotalAmount: calculatedTotal
                },
                { headers }
            )

            let order = orderRes.data

            if (!order.OrderId) {
                throw new Error("Order creation failed.")
            }

            for (let cartItem of cart) {
                let product = products.find(
                    item => Number(item.ProductId) === Number(cartItem.ProductId)
                )

                let amount = Number(product.Price) * Number(cartItem.Quantity)

                await axios.post(
                    OrderDetails_API_URL,
                    {
                        OrderId: order.OrderId,
                        ProductId: cartItem.ProductId,
                        Quantity: Number(cartItem.Quantity),
                        Price: Number(product.Price),
                        Amount: amount
                    },
                    { headers }
                )
            }

            await axios.post(
                API_URL,
                {
                    OrderId: order.OrderId,
                    PaymentDate: paymentDate,
                    PaymentMode: data.PaymentMode,
                    Amount: calculatedTotal
                },
                { headers }
            )

            for (let cartItem of cart) {
                await axios.delete(
                    `${Cart_URL}${cartItem.CartId}/`,
                    { headers }
                )
            }

            clearCart()

            alert("Payment successful.")
            navigate(`/invoice/${order.OrderId}`)

        } catch (err) {
            console.error(
                "Payment Error:",
                err.response?.data || err.message
            )

            let responseMessage = err.response?.data?.message

            if (!responseMessage && err.response?.data) {
                responseMessage = JSON.stringify(err.response.data)
            }

            setError(
                responseMessage ||
                err.message ||
                "Payment failed."
            )

        } finally {
            setLoading(false)
        }
    }

    let paymentMethods = [
        {
            value: "UPI",
            name: "UPI",
            description: "Pay using UPI",
            icon: <FaWallet />
        },
        {
            value: "Card",
            name: "Debit / Credit Card",
            description: "Visa, Mastercard and more",
            icon: <FaCreditCard />
        },
        {
            value: "Net Banking",
            name: "Net Banking",
            description: "Pay through your bank",
            icon: <FaUniversity />
        },
        {
            value: "Cash",
            name: "Cash",
            description: "Cash payment",
            icon: <FaMoneyBillWave />
        }
    ]

    return (
        <div className="bg-light min-vh-100">
            <Navbar />

            <div className="container py-5">
                <div className="mb-4">
                    <div className="d-flex align-items-center gap-2 text-success mb-2">
                        <FaLock />
                        <small className="fw-semibold">SECURE CHECKOUT</small>
                    </div>

                    <h2 className="fw-bold mb-1">Complete Your Order</h2>

                    <p className="text-muted mb-0">
                        Review your order and select your payment method.
                    </p>
                </div>

                {error && (
                    <div className="alert alert-danger rounded-3">
                        {error}
                    </div>
                )}

                {cartError && (
                    <div className="alert alert-danger rounded-3">
                        {cartError}
                    </div>
                )}

                <form onSubmit={handleSubmit(insertPayment)}>
                    <div className="row g-4">
                        <div className="col-lg-7">
                            <div className="card border-0 shadow-sm rounded-4 mb-4">
                                <div className="card-body p-4 p-md-5">
                                    <div className="d-flex align-items-center gap-3 mb-4">
                                        <div className="bg-dark text-white rounded-3 p-3">
                                            <FaCreditCard size={20} />
                                        </div>

                                        <div>
                                            <h5 className="fw-bold mb-1">
                                                Payment Details
                                            </h5>

                                            <small className="text-muted">
                                                Choose your preferred payment method
                                            </small>
                                        </div>
                                    </div>

                                    <div className="row g-3 mb-4">
                                        <div className="col-md-6">
                                            <label className="form-label text-muted small">
                                                Customer ID
                                            </label>

                                            <input
                                                className="form-control bg-light border-0 py-3"
                                                value={custId || ""}
                                                readOnly
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label text-muted small">
                                                Payment Date
                                            </label>

                                            <input
                                                className="form-control bg-light border-0 py-3"
                                                value={today()}
                                                readOnly
                                            />
                                        </div>
                                    </div>

                                    <h6 className="fw-bold mb-3">
                                        Select Payment Method
                                    </h6>

                                    <div className="row g-3">
                                        {paymentMethods.map(method => (
                                            <div className="col-md-6" key={method.value}>
                                                <label
                                                    className={`d-flex align-items-center gap-3 p-3 rounded-3 border h-100 ${selectedPayment === method.value ? "border-dark bg-light" : "bg-white"}`}
                                                    style={{
                                                        cursor: "pointer",
                                                        borderWidth: selectedPayment === method.value ? "2px" : "1px"
                                                    }}
                                                >
                                                    <input
                                                        type="radio"
                                                        value={method.value}
                                                        className="form-check-input"
                                                        {...register("PaymentMode", {
                                                            required: "Please select a payment method"
                                                        })}
                                                        onChange={() => setSelectedPayment(method.value)}
                                                    />

                                                    <span className="text-dark fs-5">
                                                        {method.icon}
                                                    </span>

                                                    <span>
                                                        <span className="fw-semibold d-block">
                                                            {method.name}
                                                        </span>

                                                        <small className="text-muted">
                                                            {method.description}
                                                        </small>
                                                    </span>

                                                    {selectedPayment === method.value && (
                                                        <FaCheckCircle className="text-success ms-auto" />
                                                    )}
                                                </label>
                                            </div>
                                        ))}
                                    </div>

                                    {errors.PaymentMode && (
                                        <p className="text-danger small mt-2 mb-0">
                                            {errors.PaymentMode.message}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="card border-0 shadow-sm rounded-4">
                                <div className="card-body p-4">
                                    <div className="d-flex align-items-center gap-3">
                                        <FaLock className="text-success fs-4" />

                                        <div>
                                            <h6 className="fw-bold mb-1">
                                                Secure Checkout
                                            </h6>

                                            <small className="text-muted">
                                                Your order details are processed through your store's payment workflow.
                                            </small>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-5">
                            <div className="card border-0 shadow-sm rounded-4">
                                <div className="card-body p-4">
                                    <h5 className="fw-bold mb-4">
                                        Order Summary
                                    </h5>

                                    <div className="mb-4">
                                        {cart.map(cartItem => {
                                            let product = products.find(
                                                item => Number(item.ProductId) === Number(cartItem.ProductId)
                                            )

                                            if (!product) return null

                                            return (
                                                <div
                                                    key={cartItem.CartId}
                                                    className="d-flex align-items-center gap-3 mb-3"
                                                >
                                                    <div
                                                        className="bg-light rounded-3 p-2"
                                                        style={{
                                                            width: "70px",
                                                            height: "70px"
                                                        }}
                                                    >
                                                        <img
                                                            src={`${API_BASE_URL}/media/products/${product.ProductImage}`}
                                                            alt={product.ProductName}
                                                            className="w-100 h-100"
                                                            style={{ objectFit: "contain" }}
                                                        />
                                                    </div>

                                                    <div className="flex-grow-1">
                                                        <div className="fw-semibold">
                                                            {product.ProductName}
                                                        </div>

                                                        <small className="text-muted">
                                                            Quantity: {cartItem.Quantity}
                                                        </small>
                                                    </div>

                                                    <strong>
                                                        ₹{(
                                                            Number(product.Price) * Number(cartItem.Quantity)
                                                        ).toLocaleString("en-IN")}
                                                    </strong>
                                                </div>
                                            )
                                        })}
                                    </div>

                                    <hr />

                                    <div className="d-flex justify-content-between mb-3">
                                        <span className="text-muted">
                                            Subtotal
                                        </span>

                                        <span className="fw-semibold">
                                            ₹{subtotal.toFixed(2)}
                                        </span>
                                    </div>

                                    <div className="d-flex justify-content-between mb-3">
                                        <span className="text-muted">
                                            GST (18%)
                                        </span>

                                        <span className="fw-semibold">
                                            ₹{gst.toFixed(2)}
                                        </span>
                                    </div>

                                    <hr />

                                    <div className="d-flex justify-content-between align-items-center mb-4">
                                        <span className="fw-bold fs-5">
                                            Grand Total
                                        </span>

                                        <span className="fw-bold fs-4 text-success">
                                            ₹{grandTotal.toLocaleString("en-IN", {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2
                                            })}
                                        </span>
                                    </div>

                                    <button
                                        className="btn btn-dark w-100 py-3 rounded-3 fw-semibold"
                                        type="submit"
                                        disabled={loading || cartLoading || cart.length === 0}
                                    >
                                        {loading
                                            ? "Processing..."
                                            : `Pay ₹${grandTotal.toFixed(2)}`
                                        }
                                    </button>

                                    <button
                                        className="btn btn-outline-secondary w-100 py-2 rounded-3 mt-3"
                                        type="button"
                                        onClick={() => navigate("/cartitem")}
                                        disabled={loading}
                                    >
                                        Back to Cart
                                    </button>

                                    <div className="text-center mt-3">
                                        <small className="text-muted">
                                            <FaLock className="me-1 text-success" />
                                            Secure order processing
                                        </small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Payment