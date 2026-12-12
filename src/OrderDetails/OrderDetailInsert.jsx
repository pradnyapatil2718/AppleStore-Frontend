
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import axios from "axios"
import API_BASE_URL from "../Config"

function OrderDetailInsert() {
    const API_URL = API_BASE_URL + "/api/orderdetails/"
    const ORDER_URL = API_BASE_URL + "/api/orders/"
    const PRODUCT_URL = API_BASE_URL + "/api/product/"

    const [order, setOrder] = useState([])
    const [product, setProduct] = useState([])
    const [error, setError] = useState("")

    const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm()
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
        showOrder()
        showProduct()
    }, [])

    const quantity = watch("Quantity")
    const price = watch("Price")
    const amount = Number(quantity || 0) * Number(price || 0)

    const productRegister = register("ProductId", {
        required: "Please select product"
    })

    const insertOrderDetail = async (data) => {
        try {
            await axios.post(API_URL, {
                OrderId: data.OrderId,
                ProductId: data.ProductId,
                Quantity: data.Quantity,
                Price: data.Price,
                Amount: amount
            })

            alert("Order Detail Successfully Inserted")
            navigate("/dashboard/orderdetail")
        }
        catch (err) {
            setError("Insert Failed")
            console.log(err.response?.data || err)
        }
    }

    return (
        <div className="container mt-4">
            <h2>Order Detail Form</h2>
            {error && <p>{error}</p>}

            <form onSubmit={handleSubmit(insertOrderDetail)}>
                <select
                    className="form-control"
                    {...register("OrderId", { required: "Please select Order ID" })}
                >
                    <option value="">Select Order</option>
                    {order.map((x) => (
                        <option key={x.OrderId} value={x.OrderId}>
                            {x.OrderId}
                        </option>
                    ))}
                </select>
                {errors.OrderId && <p>{errors.OrderId.message}</p>}

                <select
                    className="form-control"
                    {...productRegister}
                    onChange={(e) => {
                        productRegister.onChange(e)
                        const selected = product.find(x => String(x.ProductId) === e.target.value)
                        setValue("Price", selected ? selected.Price : "")
                    }}
                >
                    <option value="">Select Product</option>
                    {product.map((x) => (
                        <option key={x.ProductId} value={x.ProductId}>
                            {x.ProductName}
                        </option>
                    ))}
                </select>
                {errors.ProductId && <p>{errors.ProductId.message}</p>}

                <input
                    className="form-control"
                    type="number"
                    placeholder="Enter Quantity"
                    {...register("Quantity", {
                        required: "Quantity is required",
                        min: { value: 1, message: "Quantity must be at least 1" }
                    })}
                />
                {errors.Quantity && <p>{errors.Quantity.message}</p>}

                <input
                    className="form-control"
                    type="number"
                    placeholder="Enter Price"
                    readOnly
                    {...register("Price", { required: "Please select product" })}
                />
                {errors.Price && <p>{errors.Price.message}</p>}

                <input
                    className="form-control"
                    type="number"
                    placeholder="Enter Amount"
                    value={amount}
                    readOnly
                />

                <br />

                <button className="btn btn-success" type="submit">
                    Insert
                </button>

                <button
                    className="btn btn-secondary ms-2"
                    type="button"
                    onClick={() => navigate("/dashboard/orderdetail")}
                >
                    Cancel
                </button>
            </form>
        </div>
    )
}

export default OrderDetailInsert
