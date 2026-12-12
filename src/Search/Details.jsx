
import { useContext, useEffect, useState, useReducer } from "react"
import { AuthContext } from "../components/AuthContext"
import { CartContext } from "../components/CartContext"
import axios from "axios"
import { useParams, useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import API_BASE_URL from "../Config"

function reducer(state, action) {
    switch (action.type) {
        case "add":
            return state < action.payload ? state + 1 : state

        case "sub":
            return state > 1 ? state - 1 : 1

        default:
            return state
    }
}

function Details() {
    const { id } = useParams()

    const { custId, isLogin, isAdmin } = useContext(AuthContext)

    const { showCart, cart } = useContext(CartContext)

    const [product, setProduct] = useState({})
    const [error, setError] = useState("")
    const [adding, setAdding] = useState(false)

    const navigate = useNavigate()

    const API_URL = `${API_BASE_URL}/api/product/${id}/2`

    const [state, dispatch] = useReducer(reducer, 1)

    const showProduct = async () => {
        try {
            const token = localStorage.getItem("access")

            const response = await axios.get(API_URL, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            setProduct(response.data)
        }
        catch (err) {
            console.log("Status:", err.response?.status)
            console.log("Error:", err.response?.data || err.message)

            if (err.response?.status === 401) {
                alert("Session expired. Please login again.")
                navigate("/login")
            }
        }
    }

    useEffect(() => {
        showProduct()
    }, [id])

    const addCart = async () => {
        if (!isLogin || !custId || isAdmin) {
            alert("Please login with your customer account")
            navigate("/login")
            return
        }

        if (!product.ProductId) {
            setError("Product details are not available")
            return
        }

        const stock = Number(product.Quantity)

        if (stock <= 0) {
            setError("Product is out of stock")
            return
        }

        const existingCartItem = cart.find(
            item => Number(item.ProductId) === Number(product.ProductId)
        )

        const existingQuantity = existingCartItem
            ? Number(existingCartItem.Quantity)
            : 0

        const totalQuantity = existingQuantity + state

        if (totalQuantity > stock) {
            setError(
                `Only ${stock - existingQuantity} more items can be added. Available stock: ${stock}`
            )
            return
        }

        setAdding(true)
        setError("")

        try {
            const token = localStorage.getItem("access")

            const cartData = {
                CustomerId: custId,
                ProductId: product.ProductId,
                Quantity: state
            }

            const res = await axios.post(
                `${API_BASE_URL}/api/cart/`,
                cartData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            console.log("Cart Response:", res.data)

            await showCart()

            alert("Product added to cart")

            navigate("/cartitem")
        }
        catch (err) {
            console.log("Status:", err.response?.status)
            console.log("Django Error:", err.response?.data)

            setError(
                err.response?.data
                    ? JSON.stringify(err.response.data)
                    : "Failed to add product to cart"
            )
        }
        finally {
            setAdding(false)
        }
    }

    return (
        <div className="bg-light min-vh-100">
            <Navbar />

            <div className="container py-5">
                {error && (
                    <div className="alert alert-danger">
                        {error}
                    </div>
                )}

                {product.ProductId && (
                    <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                        <div className="row g-0 align-items-center">
                            <div className="col-md-5 bg-white p-4">
                                <div
                                    className="d-flex align-items-center justify-content-center"
                                    style={{ minHeight: "420px" }}
                                >
                                    <img
                                        src={`${API_BASE_URL}/media/products/${product.ProductImage}`}
                                        alt={product.ProductName}
                                        className="img-fluid"
                                        style={{
                                            height: "350px",
                                            width: "100%",
                                            objectFit: "contain"
                                        }}
                                    />
                                </div>
                            </div>

                            <div className="col-md-7">
                                <div className="p-4 p-md-5">
                                    <span className="badge bg-light text-dark border mb-3">
                                        Product Details
                                    </span>

                                    <h2 className="fw-bold mb-3">
                                        {product.ProductName}
                                    </h2>

                                    <h3 className="text-success fw-bold mb-4">
                                        ₹{product.Price}
                                    </h3>

                                    <hr />

                                    <div className="mb-3">
                                        <p className="mb-2">
                                            <span className="text-muted">
                                                Product ID:
                                            </span>
                                            <strong>{product.ProductId}</strong>
                                        </p>

                                        <p className="mb-2">
                                            <span className="text-muted">
                                                Category:
                                            </span>
                                            <strong>{product.CategoryId}</strong>
                                        </p>

                                        <p className="mb-2">
                                            <span className="text-muted">
                                                Color:
                                            </span>
                                            <strong>{product.Color}</strong>
                                        </p>

                                        <p className="mb-2">
                                            <span className="text-muted">
                                                Storage:
                                            </span>
                                            <strong>{product.Storage}</strong>
                                        </p>
                                    </div>

                                    <div className="mb-3">
                                        {Number(product.Quantity) > 0 ? (
                                            <span className="text-success fw-semibold">
                                                Available Stock: {product.Quantity}
                                            </span>
                                        ) : (
                                            <span className="text-danger fw-bold">
                                                Out of Stock
                                            </span>
                                        )}
                                    </div>

                                    <div className="d-flex align-items-center gap-3 my-4">
                                        <span className="fw-semibold">
                                            Quantity:
                                        </span>

                                        <div className="btn-group border rounded-3 overflow-hidden">
                                            <button
                                                className="btn btn-light px-3"
                                                disabled={state <= 1}
                                                onClick={() => dispatch({
                                                    type: "sub"
                                                })}
                                            >
                                                −
                                            </button>

                                            <span className="px-4 py-2 fw-semibold">
                                                {state}
                                            </span>

                                            <button
                                                className="btn btn-light px-3"
                                                disabled={
                                                    state >= Number(product.Quantity) ||
                                                    Number(product.Quantity) <= 0
                                                }
                                                onClick={() => dispatch({
                                                    type: "add",
                                                    payload: Number(product.Quantity)
                                                })}
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <h6 className="fw-bold">
                                            Description
                                        </h6>

                                        <p className="text-muted">
                                            {product.Description}
                                        </p>
                                    </div>

                                    <button
                                        className="btn btn-dark btn-lg w-100 rounded-3 fw-semibold"
                                        onClick={addCart}
                                        disabled={
                                            adding ||
                                            Number(product.Quantity) <= 0
                                        }
                                    >
                                        {Number(product.Quantity) <= 0
                                            ? "Out of Stock"
                                            : adding
                                                ? "Adding..."
                                                : "Add to Cart"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Details
