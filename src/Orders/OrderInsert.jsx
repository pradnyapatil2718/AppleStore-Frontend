
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import axios from "axios"
import API_BASE_URL from "../Config"

function OrderInsert() {
    const API_URL = API_BASE_URL + "/api/orders/"
    const CUSTOMER_URL = API_BASE_URL + "/api/customer/"

    const [customer, setCustomer] = useState([])
    const [error, setError] = useState("")

    const { register, handleSubmit, formState: { errors } } = useForm()
    const navigate = useNavigate()

    const showCustomer = async () => {
        try {
            const res = await axios.get(CUSTOMER_URL)
            setCustomer(res.data)
        }
        catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        showCustomer()
    }, [])

    const insertOrder = async (data) => {
        try {
            await axios.post(API_URL, {
                CustomerId: data.CustomerId,
                OrderDate: data.OrderDate,
                TotalAmount: data.TotalAmount
            })

            alert("Order Successfully Inserted")
            navigate("/dashboard/order")
        }
        catch (err) {
            setError("Insert Failed")
            console.log(err.response?.data || err)
        }
    }

    return (
        <div className="container mt-4">
            <h2>Order Form</h2>

            {error && <p className="text-danger">{error}</p>}

            <form onSubmit={handleSubmit(insertOrder)}>
                <div className="mb-3">
                    <select
                        className="form-control"
                        {...register("CustomerId", {
                            required: "Please select customer"
                        })}
                    >
                        <option value="">Select Customer</option>

                        {customer.map((x) => (
                            <option key={x.CustomerId} value={x.CustomerId}>
                                {x.CustomerName}
                            </option>
                        ))}
                    </select>

                    {errors.CustomerId &&
                        <p className="text-danger">{errors.CustomerId.message}</p>}
                </div>

                <div className="mb-3">
                    <input
                        type="date"
                        className="form-control"
                        {...register("OrderDate", {
                            required: "Order Date is required"
                        })}
                    />

                    {errors.OrderDate &&
                        <p className="text-danger">{errors.OrderDate.message}</p>}
                </div>

                <div className="mb-3">
                    <input
                        type="number"
                        className="form-control"
                        placeholder="Enter Amount"
                        {...register("TotalAmount", {
                            required: "Amount is required",
                            min: {
                                value: 1,
                                message: "Amount must be greater than zero"
                            }
                        })}
                    />

                    {errors.TotalAmount &&
                        <p className="text-danger">{errors.TotalAmount.message}</p>}
                </div>

                <button type="submit" className="btn btn-success me-2">
                    Insert
                </button>

                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => navigate("/dashboard/order")}
                >
                    Cancel
                </button>
            </form>
        </div>
    )
}

export default OrderInsert
