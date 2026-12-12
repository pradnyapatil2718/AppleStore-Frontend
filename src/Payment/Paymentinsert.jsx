
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import axios from "axios"
import Navbar from "../components/Navbar"
import API_BASE_URL from "../Config"

function PaymentInsert() {
    const API_URL = API_BASE_URL + "/api/payment/"
    const ORDER_URL = API_BASE_URL + "/api/orders/"

    const [order, setOrder] = useState([])
    const [error, setError] = useState("")

    const { register, handleSubmit, formState: { errors } } = useForm()
    const navigate = useNavigate()

    const showOrder = async () => {
        try {
            const res = await axios.get(ORDER_URL)
            setOrder(res.data)
        }
        catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        showOrder()
    }, [])

    const insertPayment = async (data) => {
        try {
            await axios.post(API_URL, {
                OrderId: data.OrderId,
                PaymentDate: data.PaymentDate,
                PaymentMode: data.PaymentMode,
                Amount: data.Amount
            })

            alert("Payment Inserted Successfully")
            navigate("/dashboard/payment")
        }
        catch (err) {
            setError("Insert Failed")
            console.log(err.response?.data || err)
        }
    }

    return (
        <div className="container mt-5">
            <Navbar />

            <h2>Payment Form</h2>
            {error && <p>{error}</p>}

            <form onSubmit={handleSubmit(insertPayment)}>
                <select
                    className="form-control"
                    {...register("OrderId", {
                        required: "Please select Order ID"
                    })}
                >
                    <option value="">Select Order</option>
                    {order.map((x) => (
                        <option key={x.OrderId} value={x.OrderId}>
                            {x.OrderId}
                        </option>
                    ))}
                </select>
                {errors.OrderId && <p>{errors.OrderId.message}</p>}

                <input
                    className="form-control"
                    type="date"
                    {...register("PaymentDate", {
                        required: "Payment Date Required"
                    })}
                />
                {errors.PaymentDate && <p>{errors.PaymentDate.message}</p>}

                <input
                    className="form-control"
                    type="text"
                    placeholder="Enter Payment Mode"
                    {...register("PaymentMode", {
                        required: "Payment Mode Required"
                    })}
                />
                {errors.PaymentMode && <p>{errors.PaymentMode.message}</p>}

                <input
                    className="form-control"
                    type="number"
                    step="0.01"
                    placeholder="Enter Amount"
                    {...register("Amount", {
                        required: "Amount Required",
                        min: {
                            value: 0.01,
                            message: "Amount must be greater than zero"
                        }
                    })}
                />
                {errors.Amount && <p>{errors.Amount.message}</p>}

                <br />

                <button className="btn btn-success me-2" type="submit">
                    Insert
                </button>

                <button
                    className="btn btn-secondary"
                    type="button"
                    onClick={() => navigate("/cartitem")}
                >
                    Cancel
                </button>
            </form>
        </div>
    )
}

export default PaymentInsert
