
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import axios from "axios"
import API_BASE_URL from "../Config"

function CartInsert() {
 const API_URL = API_BASE_URL + "/api/cart/"
    const CUSTOMER_URL = API_BASE_URL + "/api/customer/"
    const PRODUCT_URL = API_BASE_URL + "/api/product/"


    const [customer, setCustomer] = useState([])
    const [product, setProduct] = useState([])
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
        showCustomer()
        showProduct()
    }, [])

    const insertCart = async (data) => {
        try {
            await axios.post(API_URL, {
                CustomerId: data.CustomerId,
                ProductId: data.ProductId,
                Quantity: data.Quantity
            })

            alert("Cart Inserted Successfully")
            navigate("/dashboard/cart")
        }
        catch (err) {
            setError("Insert Failed")
            console.log(err.response?.data || err)
        }
    }

    return (
        <div className="container mt-4">
            <h2>Cart Form</h2>
            {error && <p>{error}</p>}

            <form onSubmit={handleSubmit(insertCart)}>
                
                <label>Customer:</label>
                <select className="form-control"
                {...register("CustomerId", {
                    required: "Please select Customer"
                })}>
                    <option value="">Select Customer</option>
                    {customer.map((x) => (
                        <option key={x.CustomerId} value={x.CustomerId}>
                            {x.CustomerName}
                        </option>
                    ))}
                </select>
                {errors.CustomerId && <p>{errors.CustomerId.message}</p>}
                    

                
                <label>Product:</label>
                <select className="form-control"
                {...register("ProductId", {
                    required: "Please select Product"
                })}>
                    <option value="">Select Product</option>
                    {product.map((x) => (
                        <option key={x.ProductId} value={x.ProductId}>
                            {x.ProductName}
                        </option>
                    ))}
                </select>
                {errors.ProductId && <p>{errors.ProductId.message}</p>}
              
                
                  <div className="mb-3">
                <label>Quantity:</label>
                <input className="form-control"
                 type="number" placeholder="Enter Quantity"
                    {...register("Quantity", {
                        required: "Quantity Required",
                        min: { value: 1, message: "Minimum quantity is 1" }
                    })} />
                {errors.Quantity && <p>{errors.Quantity.message}</p>}
                </div>

                  <div className="mb-3">
                <button type="submit" className="btn btn-success me-2">Insert</button>
                <button type="button"  className="btn btn-secondary"
                onClick={() => navigate("/dashboard/cart")}>Cancel</button>
                </div>
            </form>
        </div>
    )
}

export default CartInsert
