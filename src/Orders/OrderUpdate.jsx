
import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useForm } from "react-hook-form"
import axios from "axios"
import API_BASE_URL from "../Config"

function Orderupdate() {
    const { id } = useParams()
    const API_URL = API_BASE_URL + "/api/orders/"
    const CUSTOMER_URL = API_BASE_URL + "/api/customer/"

    const [error, setError] = useState("")
    const [customer, setCustomer] = useState([])
    const [customerId, setCustomerId] = useState("")

    const { register, handleSubmit, setValue, formState: { errors } } = useForm()
    const navigate = useNavigate()

    const customerRegister = register("CustomerId", {
        required: "Please select customer ID"
    })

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

    const showOrder = async () => {
        try {
            const res = await axios.get(`${API_URL}${id}/`)

            setCustomerId(String(res.data.CustomerId))
            setValue("CustomerId", String(res.data.CustomerId))
            setValue("OrderDate", res.data.OrderDate)
            setValue("TotalAmount", res.data.TotalAmount)
        }
        catch (err) {
            setError("Failed to load Order")
            console.log(err.response?.data || err)
        }
    }

    useEffect(() => {
        showOrder()
    }, [id])

    const updateOrder = async (data) => {
        try {
            await axios.put(`${API_URL}${id}/`, {
                CustomerId: data.CustomerId,
                OrderDate: data.OrderDate,
                TotalAmount: data.TotalAmount
            })

            alert("Order Updated Successfully")
            navigate("/dashboard/order")
        }
        catch (err) {
            setError("Update Failed")
            console.log(err.response?.data || err)
        }
    }

    return (
        <div>
            <h2>Update Order</h2>
            {error && <p>{error}</p>}

            <form onSubmit={handleSubmit(updateOrder)}>
                <label>Customer ID:</label>
                <select
                    className="form-control"
                    {...customerRegister}
                    value={customerId}
                    onChange={(e) => {
                        customerRegister.onChange(e)
                        setCustomerId(e.target.value)
                    }}
                >
                    <option value="">Select Customer</option>
                    {customer.map((x) => (
                        <option key={x.CustomerId} value={x.CustomerId}>
                            {x.CustomerName}
                        </option>
                    ))}
                </select>
                {errors.CustomerId && <p>{errors.CustomerId.message}</p>}

                <label>Order Date:</label>
                <input
                    className="form-control"
                    type="date"
                    {...register("OrderDate", {
                        required: "Order Date is required"
                    })}
                />
                {errors.OrderDate && <p>{errors.OrderDate.message}</p>}

                <label>Total Amount:</label>
                <input
                    className="form-control"
                    type="number"
                    placeholder="Enter Amount"
                    {...register("TotalAmount", {
                        required: "Amount is required"
                    })}
                />
                {errors.TotalAmount && <p>{errors.TotalAmount.message}</p>}

                <br />

                <button type="submit" className="btn btn-success">
                    Update
                </button>

                <button
                    type="button"
                    className="btn btn-secondary ms-2"
                    onClick={() => navigate("/dashboard/order")}
                >
                    Cancel
                </button>
            </form>
        </div>
    )
}

export default Orderupdate
