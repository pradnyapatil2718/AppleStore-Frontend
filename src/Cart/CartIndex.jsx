
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import API_BASE_URL from "../Config"

function CartIndex() {
    const API_URL = API_BASE_URL + "/api/cart/"
    const CUSTOMER_URL = API_BASE_URL + "/api/customer/"
    const PRODUCT_URL = API_BASE_URL + "/api/product/"

    const [cart, setCart] = useState([])
    const [customer, setCustomer] = useState([])
    const [product, setProduct] = useState([])
    const [error, setError] = useState("")

    const navigate = useNavigate()

    const showCart = async () => {
        try {
            const res = await axios.get(API_URL)
            setCart(res.data)
        }
        catch (err) {
            setError("Cart Data Fetch Failed")
            console.log(err)
        }
    }

    const showCustomer = async () => {
        try {
            const res = await axios.get(CUSTOMER_URL)
            setCustomer(res.data)
        }
        catch (err) {
            console.log(err)
        }
    }

    const showProduct = async () => {
        try {
            const res = await axios.get(PRODUCT_URL)
            setProduct(res.data)
        }
        catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        showCart()
        showCustomer()
        showProduct()
    }, [])

    const deleteCart = async (id) => {
        if (window.confirm("Are you sure you want to delete this cart?")) {
            try {
                await axios.delete(`${API_URL}${id}/`)
                alert("Cart Deleted Successfully")
                showCart()
            }
            catch (err) {
                setError("Delete Failed")
                console.log(err.response?.data)
            }
        }
    }

    return (
        <div>
            <h2>Cart List</h2>
            {error && <p>{error}</p>}

            <button
                className="btn btn-primary mb-3"
                onClick={() => navigate("/dashboard/cart/insert")}
            >
                Add Cart
            </button>

            <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>Cart ID</th>
                        <th>Customer Name</th>
                        <th>Product Name</th>
                        <th>Quantity</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {cart.map((x) => (
                        <tr key={x.CartId}>
                            <td>{x.CartId}</td>
                            <td>
                                {customer.find(c => String(c.CustomerId) === String(x.CustomerId))?.CustomerName}
                            </td>
                            <td>
                                {product.find(p => String(p.ProductId) === String(x.ProductId))?.ProductName}
                            </td>
                            <td>{x.Quantity}</td>
                            <td>
                                <button
                                    className="btn btn-warning btn-sm me-2"
                                    onClick={() => navigate(`/dashboard/cart/update/${x.CartId}`)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => deleteCart(x.CartId)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default CartIndex
