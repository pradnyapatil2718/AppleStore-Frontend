
import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useForm } from "react-hook-form"
import axios from "axios"
import API_BASE_URL from "../Config"

function CustomerUpdate() {
    const { id } = useParams()
      const API_URL = API_BASE_URL + "/api/customer/"

    const [error, setError] = useState("")

    const { register, handleSubmit, setValue, formState: { errors } } = useForm()
    const navigate = useNavigate()

    useEffect(() => {
        axios.get(`${API_URL}${id}/`)
            .then(response => {
                setValue("CustomerName", response.data.CustomerName)
                setValue("Email", response.data.Email)
                setValue("Mobile", response.data.Mobile)
                setValue("Address", response.data.Address)
                setValue("City", response.data.City)
            })
            .catch(err => {
                console.log(err)
                setError("Data Fetch Failed")
            })
    }, [id, setValue])

    const updateCustomer = async (data) => {
        try {
            const customerData = {
                CustomerName: data.CustomerName,
                Email: data.Email,
                Mobile: data.Mobile,
                Address: data.Address,
                City: data.City
            }

            if (data.Password) {
                customerData.Password = data.Password
            }

            await axios.put(`${API_URL}${id}/`, customerData)

            alert("Customer Updated Successfully")
            navigate("/dashboard/customer")
        }
        catch (err) {
            console.log(err.response?.data || err)
            setError("Update Failed")
        }
    }

    return (
        <div>
            <h2>Update Customer</h2>
            {error && <p>{error}</p>}

            <form onSubmit={handleSubmit(updateCustomer)}>
                <label>Customer Name:</label>
                <input className="form-control"
                type="text"
                    placeholder="Enter Name"
                    {...register("CustomerName", {
                        required: "Customer Name Required"
                    })} />
                {errors.CustomerName && <p>{errors.CustomerName.message}</p>}
                

                <label>Email:</label>
                <input className="form-control"
                type="email"
                    placeholder="Enter Email"
                    {...register("Email", {
                        required: "Customer Email Required"
                    })} />
                {errors.Email && <p>{errors.Email.message}</p>}
                

                <label>Mobile:</label>
                <input className="form-control"
                type="tel"
                    placeholder="Enter Mobile"
                    {...register("Mobile", {
                        required: "Customer Mobile Required"
                    })} />
                {errors.Mobile && <p>{errors.Mobile.message}</p>}
                

                <label>Address:</label>
                <input className="form-control"
                type="text"
                    placeholder="Enter Address"
                    {...register("Address", {
                        required: "Customer Address Required"
                    })} />
                {errors.Address && <p>{errors.Address.message}</p>}
                

                <label>Customer City:</label>
                <input className="form-control"
                 type="text"
                    placeholder="Enter City"
                    {...register("City", {
                        required: "Customer City Required"
                    })} />
                {errors.City && <p>{errors.City.message}</p>}
                

                <label>Password:</label>
                <input className="form-control"
                 type="password"
                    placeholder="Enter new Password (optional)"
                    {...register("Password")} />
                
                    <br/>
                <button type="submit"  className="btn btn-success">Update</button>
                <button type="button" 
                 className="btn btn-secondary ms-2"
                 onClick={() => navigate("/dashboard/customer")}>
                    Cancel
                </button>
            </form>
        </div>
    )
}

export default CustomerUpdate
