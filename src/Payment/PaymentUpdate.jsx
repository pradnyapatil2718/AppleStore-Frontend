
import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useForm } from "react-hook-form"
import axios from "axios"
import API_BASE_URL from "../Config"

function PaymentUpdate() {
    const { id } = useParams()
    const API_URL = API_BASE_URL + "/api/payment/"
    const ORDER_URL = API_BASE_URL + "/api/orders/"

    const [order, setOrder] = useState([])
    const [orderId, setOrderId] = useState("")
    const [error, setError] = useState("")

    const { register, handleSubmit, setValue, formState: { errors } } = useForm()
    const navigate = useNavigate()

    useEffect(() => {
        axios.get(ORDER_URL)
            .then(response => {
                setOrder(response.data)
            })
            .catch(err => console.log(err))
    }, [])

    useEffect(() => {
        axios.get(`${API_URL}${id}/1/`)
            .then(response => {
                setOrderId(String(response.data.OrderId))
                setValue("OrderId", String(response.data.OrderId))
                setValue("PaymentDate", response.data.PaymentDate)
                setValue("PaymentMode", response.data.PaymentMode)
                setValue("Amount", response.data.Amount)
            })
            .catch(err => {
                console.log(err)
                setError("Data Fetch Failed")
            })
    }, [id, setValue])

    const orderRegister = register("OrderId", {
        required: "Please select Order ID"
    })

    const updatePayment = async (data) => {
        try {
            await axios.put(`${API_URL}${id}/1/`, {
                OrderId: data.OrderId,
                PaymentDate: data.PaymentDate,
                PaymentMode: data.PaymentMode,
                Amount: data.Amount
            })

            alert("Payment Updated Successfully")
            navigate("/dashboard/payment")
        }
        catch (err) {
            console.log(err.response?.data || err)
            setError("Update Failed")
        }
    }

    return (
        <div>
            <h2>Update Payment</h2>
            {error && <p>{error}</p>}

            <form onSubmit={handleSubmit(updatePayment)}>
                <label>Order ID:</label>
                <select
                    className="form-control"
                    {...orderRegister}
                    value={orderId}
                    onChange={(e) => {
                        orderRegister.onChange(e)
                        setOrderId(e.target.value)
                    }}
                >
                    <option value="">Select Order</option>
                    {order.map((x) => (
                        <option key={x.OrderId} value={x.OrderId}>
                            {x.OrderId}
                        </option>
                    ))}
                </select>
                {errors.OrderId && <p>{errors.OrderId.message}</p>}

                <label>Payment Date:</label>
                <input
                    className="form-control"
                    type="date"
                    {...register("PaymentDate", {
                        required: "Payment Date Required"
                    })}
                />
                {errors.PaymentDate && <p>{errors.PaymentDate.message}</p>}

                <label>Payment Mode:</label>
                <input
                    className="form-control"
                    type="text"
                    placeholder="Enter Payment Mode"
                    {...register("PaymentMode", {
                        required: "Payment Mode Required"
                    })}
                />
                {errors.PaymentMode && <p>{errors.PaymentMode.message}</p>}

                <label>Amount:</label>
                <input
                    className="form-control"
                    type="number"
                    step="0.01"
                    placeholder="Enter Amount"
                    {...register("Amount", {
                        required: "Amount Required"
                    })}
                />
                {errors.Amount && <p>{errors.Amount.message}</p>}

                <br />

                <button type="submit" className="btn btn-success">
                    Update
                </button>

                <button
                    type="button"
                    className="btn btn-secondary ms-2"
                    onClick={() => navigate("/dashboard/payment")}
                >
                    Cancel
                </button>
            </form>
        </div>
    )
}

export default PaymentUpdate
