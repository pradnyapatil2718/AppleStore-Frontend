
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import API_BASE_URL from "../Config"

function PaymentIndex() {
    const API_URL = API_BASE_URL + "/api/payment/1/"

    const [payment, setPayment] = useState([])
    const [error, setError] = useState("")
    const navigate = useNavigate()

    const getAuthConfig = () => {
        let token = localStorage.getItem("access")

        return {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    }

    const showPayment = async () => {
        try {
            const res = await axios.get(API_URL, getAuthConfig())
            setPayment(res.data)
            setError("")
        }
        catch (err) {
            setError("Data Fetch Failed")
            console.log(err.response?.data || err.message)
        }
    }

    useEffect(() => {
        showPayment()
    }, [])

    const deletePayment = async (id) => {
        try {
            await axios.delete(
                `${API_BASE_URL}/api/payment/${id}/1/`,
                getAuthConfig()
            )

            alert("Payment Deleted Successfully")
            showPayment()
        }
        catch (err) {
            setError("Delete Failed")
            console.log(err.response?.data || err)
        }
    }

    return (
        <div>
            <h2>Payment List</h2>
            {error && <p>{error}</p>}

            <button
                className="btn btn-primary mb-3"
                onClick={() => navigate("/dashboard/payment/insert")}
            >
                Add Payment
            </button>

            <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>Payment ID</th>
                        <th>Order ID</th>
                        <th>Payment Date</th>
                        <th>Payment Mode</th>
                        <th>Amount</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {payment.map((x) => (
                        <tr key={x.PaymentId}>
                            <td>{x.PaymentId}</td>
                            <td>{x.OrderId}</td>
                            <td>{x.PaymentDate}</td>
                            <td>{x.PaymentMode}</td>
                            <td>{x.Amount}</td>
                            <td>
                                <button
                                    className="btn btn-warning btn-sm me-2"
                                    onClick={() => navigate(`/dashboard/payment/update/${x.PaymentId}`)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => deletePayment(x.PaymentId)}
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

export default PaymentIndex
