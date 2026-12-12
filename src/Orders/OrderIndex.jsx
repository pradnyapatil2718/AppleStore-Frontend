
import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import axios from "axios"
import API_BASE_URL from "../Config"

function OrderIndex() {
    const API_URL = API_BASE_URL + "/api/orders/"

    const [order, setOrder] = useState([])
    const [error, setError] = useState("")

    const showOrders = async () => {
        try {
            const res = await axios.get(API_URL)
            setOrder(res.data)
            setError("")
        }
        catch (err) {
            setError("Failed to load orders")
            console.log(err)
        }
    }

    useEffect(() => {
        showOrders()
    }, [])

    const deleteOrder = async (id) => {
        try {
            await axios.delete(`${API_URL}${id}/`)
            alert("Order Deleted")
            showOrders()
        }
        catch (err) {
            setError("Delete Failed")
            console.log(err)
        }
    }

    return (
        <div>
            <h2>Orders List</h2>

            {error && <p className="text-danger">{error}</p>}

            <Link to="/dashboard/order/insert" className="btn btn-primary mb-3">
                Add New Order
            </Link>

            <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>Order ID</th>
                        <th>Customer ID</th>
                        <th>Order Date</th>
                        <th>Total Amount</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {order.map((item) => (
                        <tr key={item.OrderId}>
                            <td>{item.OrderId}</td>
                            <td>{item.CustomerId}</td>
                            <td>{item.OrderDate}</td>
                            <td>{item.TotalAmount}</td>
                            <td>
                                <Link
                                    to={`/dashboard/order/update/${item.OrderId}`}
                                    className="btn btn-warning btn-sm me-2"
                                >
                                    Edit
                                </Link>

                                <button
                                    onClick={() => deleteOrder(item.OrderId)}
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

export default OrderIndex
