
import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useForm } from "react-hook-form"
import axios from "axios"
import API_BASE_URL from "../Config"

function OrderDetailUpdate() {
    const { id } = useParams()
    const API_URL = API_BASE_URL + "/api/orderdetails/"
    const ORDER_URL = API_BASE_URL + "/api/orders/"
    const PRODUCT_URL = API_BASE_URL + "/api/product/"

    const [order, setOrder] = useState([])
    const [product, setProduct] = useState([])
    const [error, setError] = useState("")
    const [quantity, setQuantity] = useState("")
    const [price, setPrice] = useState("")
    const [orderId, setOrderId] = useState("")
    const [productId, setProductId] = useState("")

    const { register, handleSubmit, setValue, formState: { errors } } = useForm()
    const navigate = useNavigate()

    useEffect(() => {
        axios.get(ORDER_URL)
            .then(response => {
                setOrder(response.data)
            })
            .catch(err => console.log(err))

        axios.get(PRODUCT_URL)
            .then(response => {
                setProduct(response.data)
            })
            .catch(err => console.log(err))
    }, [])

    useEffect(() => {
        axios.get(`${API_URL}${id}/`)
            .then(response => {
                setOrderId(String(response.data.OrderId))
                setProductId(String(response.data.ProductId))
                setQuantity(response.data.Quantity)
                setPrice(response.data.Price)

                setValue("OrderId", String(response.data.OrderId))
                setValue("ProductId", String(response.data.ProductId))
                setValue("Quantity", response.data.Quantity)
                setValue("Price", response.data.Price)
            })
            .catch(err => {
                console.log(err)
                setError("Data Fetch Failed")
            })
    }, [id, setValue])

    const amount = Number(quantity || 0) * Number(price || 0)

    const updateOrderDetail = async (data) => {
        try {
            await axios.put(`${API_URL}${id}/`, {
                OrderId: data.OrderId,
                ProductId: data.ProductId,
                Quantity: data.Quantity,
                Price: data.Price,
                Amount: Number(data.Quantity) * Number(data.Price)
            })

            alert("Order Detail Updated Successfully")
            navigate("/dashboard/orderdetail")
        }
        catch (err) {
            console.log(err.response?.data || err)
            setError("Update Failed")
        }
    }

    const orderRegister = register("OrderId", {
        required: "Please select Order ID"
    })

    const productRegister = register("ProductId", {
        required: "Please select Product"
    })

    const quantityRegister = register("Quantity", {
        required: "Quantity is required",
        min: { value: 1, message: "Quantity must be at least 1" }
    })

    return (
        <div>
            <h2>Update Order Detail</h2>
            {error && <p>{error}</p>}

            <form onSubmit={handleSubmit(updateOrderDetail)}>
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

                <label>Product:</label>
                <select
                    className="form-control"
                    {...productRegister}
                    value={productId}
                    onChange={(e) => {
                        productRegister.onChange(e)
                        setProductId(e.target.value)
                        const selected = product.find(x => String(x.ProductId) === e.target.value)
                        const selectedPrice = selected ? selected.Price : ""
                        setPrice(selectedPrice)
                        setValue("Price", selectedPrice)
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

                <label>Quantity:</label>
                <input
                    className="form-control"
                    type="number"
                    value={quantity}
                    placeholder="Enter Quantity"
                    {...quantityRegister}
                    onChange={(e) => {
                        quantityRegister.onChange(e)
                        setQuantity(e.target.value)
                    }}
                />
                {errors.Quantity && <p>{errors.Quantity.message}</p>}

                <label>Price:</label>
                <input
                    className="form-control"
                    type="number"
                    value={price}
                    readOnly
                    {...register("Price", { required: "Price is required" })}
                />
                {errors.Price && <p>{errors.Price.message}</p>}

                <label>Amount:</label>
                <input
                    className="form-control"
                    type="number"
                    value={amount}
                    readOnly
                />

                <br />

                <button type="submit" className="btn btn-success">
                    Update
                </button>

                <button
                    type="button"
                    className="btn btn-secondary ms-2"
                    onClick={() => navigate("/dashboard/orderdetail")}
                >
                    Cancel
                </button>
            </form>
        </div>
    )
}

export default OrderDetailUpdate
