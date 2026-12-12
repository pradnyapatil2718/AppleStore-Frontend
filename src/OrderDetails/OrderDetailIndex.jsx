
import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import axios from "axios"
import API_BASE_URL from "../Config"

function OrderDetailIndex() {
    const API_URL = API_BASE_URL + "/api/orderdetails/"
    const [orderDetail, setOrderDetail] = useState([])
    const [error, setError] = useState("")

    const showOrderDetails = async () => {
        try {
            const res = await axios.get(API_URL)
            setOrderDetail(res.data)
            setError("")
        }
        catch (err) {
            setError("Failed to load order details")
            console.log(err)
        }
    }

    useEffect(() => {
        showOrderDetails()
    }, [])

    const deleteOrderDetail = async (id) => {
        try {
            await axios.delete(`${API_URL}${id}/`)
            alert("Order Detail Deleted")
            showOrderDetails()
        }
        catch (err) {
            setError("Delete Failed")
            console.log(err)
        }
    }

    return (
        <div>
            <h2>Order Details List</h2>

            {error && <p className="text-danger">{error}</p>}

            <Link to="/dashboard/orderdetail/insert" className="btn btn-primary mb-3">
                Add New Order Details
            </Link>

            <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>Order Details ID</th>
                        <th>Order ID</th>
                        <th>Product ID</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Amount</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {orderDetail.map((item) => (
                        <tr key={item.OrderDetailId}>
                            <td>{item.OrderDetailId}</td>
                            <td>{item.OrderId}</td>
                            <td>{item.ProductId}</td>
                            <td>{item.Quantity}</td>
                            <td>{item.Price}</td>
                            <td>{item.Amount}</td>
                            <td>
                                <Link
                                    to={`/dashboard/orderdetail/update/${item.OrderDetailId}`}
                                    className="btn btn-warning btn-sm me-2"
                                >
                                    Edit
                                </Link>

                                <button
                                    onClick={() => deleteOrderDetail(item.OrderDetailId)}
                                    className="btn btn-danger btn-sm"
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

export default OrderDetailIndex