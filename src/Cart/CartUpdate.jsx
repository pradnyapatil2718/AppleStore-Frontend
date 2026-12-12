
import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useForm } from "react-hook-form"
import axios from "axios"
import API_BASE_URL from "../Config"

function CartUpdate() {
    const { id } = useParams()
     const API_URL = API_BASE_URL + "/api/cart/"
    const CUSTOMER_URL = API_BASE_URL + "/api/customer/"
    const PRODUCT_URL = API_BASE_URL + "/api/product/"

    const [customer, setCustomer] = useState([])
    const [product, setProduct] = useState([])
    const [customerId, setCustomerId] = useState("")
    const [productId, setProductId] = useState("")
    const [error, setError] = useState("")

    const { register, handleSubmit, setValue, formState: { errors } } = useForm()
    const navigate = useNavigate()

    useEffect(() => {
        axios.get(CUSTOMER_URL)
            .then(response => setCustomer(response.data))
            .catch(err => console.log(err))

        axios.get(PRODUCT_URL)
            .then(response => setProduct(response.data))
            .catch(err => console.log(err))
    }, [])

    useEffect(() => {
        axios.get(`${API_URL}${id}/`)
            .then(response => {
                setCustomerId(String(response.data.CustomerId))
                setProductId(String(response.data.ProductId))

                setValue("CustomerId", String(response.data.CustomerId))
                setValue("ProductId", String(response.data.ProductId))
                setValue("Quantity", response.data.Quantity)
            })
            .catch(err => {
                console.log(err)
                setError("Data Fetch Failed")
            })
    }, [id, setValue])

    const customerRegister = register("CustomerId", {
        required: "Please select Customer"
    })

    const productRegister = register("ProductId", {
        required: "Please select Product"
    })

    const updateCart = async (data) => {
        try {
            await axios.put(`${API_URL}${id}/`, {
                CustomerId: data.CustomerId,
                ProductId: data.ProductId,
                Quantity: data.Quantity
            })

            alert("Cart Updated Successfully")
            navigate("/dashboard/cart")
        }
        catch (err) {
            console.log(err.response?.data || err)
            setError("Update Failed")
        }
    }

    return (
        <div>
            <h2>Update Cart</h2>
            {error && <p>{error}</p>}

            <form onSubmit={handleSubmit(updateCart)}>
                <label>Customer:</label>
                <select className="form-control"
                 {...customerRegister} value={customerId} onChange={(e) => {
                    customerRegister.onChange(e)
                    setCustomerId(e.target.value)
                }}>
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
                 {...productRegister} value={productId} onChange={(e) => {
                    productRegister.onChange(e)
                    setProductId(e.target.value)
                }}>
                    <option value="">Select Product</option>
                    {product.map((x) => (
                        <option key={x.ProductId} value={x.ProductId}>
                            {x.ProductName}
                        </option>
                    ))}
                </select>
                {errors.ProductId && <p>{errors.ProductId.message}</p>}

                <label>Quantity:</label>
                <input className="form-control"
                type="number" placeholder="Enter Quantity"
                    {...register("Quantity", {
                        required: "Quantity Required",
                        min: { value: 1, message: "Minimum quantity is 1" }
                    })} />
                {errors.Quantity && <p>{errors.Quantity.message}</p>}
                <br />

                <button type="submit"  className="btn btn-success">Update</button>
                <button type="button" 
                 className="btn btn-secondary ms-2"
                  onClick={() => navigate("/dashboard/cart")}>Cancel</button>
            </form>
        </div>
    )
}

export default CartUpdate
    