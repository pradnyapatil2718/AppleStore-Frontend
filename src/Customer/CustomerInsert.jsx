
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import axios from "axios"
import API_BASE_URL from "../Config"

function CustomerInsert() {
       const API_URL = API_BASE_URL + "/api/customer/"
    const { register, handleSubmit, formState: { errors } } = useForm()
    const [error, setError] = useState("")
    const navigate = useNavigate()

    const insertCustomer = async (data) => {
        try {
            await axios.post(API_URL, {
                CustomerName: data.CustomerName,
                Email: data.Email,
                Mobile: data.Mobile,
                Address: data.Address,
                City: data.City,
                Password: data.Password
            })
            alert("Customer inserted successfully")
            navigate("/dashboard/customer")
        }
        catch (err) {
            setError("Insert Failed")
            console.log(err.response?.data || err)
        }
    }

    return (
        <div className="container mt-4">
            <h2>Customer Form</h2>
            {error && <p>{error}</p>}
            <form onSubmit={handleSubmit(insertCustomer)}>
                
                <input className="form-control"
                type="text"
                 placeholder="Enter Name" 
                 {...register("CustomerName", 
                 { required: "Customer Name Required" })} />
                {errors.CustomerName && <p>{errors.CustomerName.message}</p>}
                <br />

                <input className="form-control"
                 type="email"
                       placeholder="Enter Email"
                        {...register("Email", {
                         required: "Customer Email Required" })} />
                {errors.Email && <p>{errors.Email.message}</p>}
                <br />

              
                <input className="form-control"
                 type="number"
                 placeholder="Enter Mobile" 
                 {...register("Mobile", 
                 { required: "Customer Mobile Required",})} />
                {errors.Mobile && <p>{errors.Mobile.message}</p>}
                <br />

                <input 
                className="form-control"
                 type="text"
                 placeholder="Enter Address" 
                 {...register("Address",
                  { required: "Customer Address Required" })} />
                {errors.Address && <p>{errors.Address.message}</p>}
                <br />

            
                <input className="form-control"
                type="text"
                 placeholder="Enter City" 
                 {...register("City",
                  { required: "Customer City Required" })} />
                {errors.City && <p>{errors.City.message}</p>}
                <br />

                <input className="form-control"
                type="password"
                 placeholder="Enter Password" 
                 {...register("Password", 
                 { required: "Customer Password Required" })} />
                {errors.Password && <p>{errors.Password.message}</p>}
                <br />
                
                <button type="submit" className="btn btn-success">Insert</button>
                <button type="button" className="btn btn-secondary ms-2"
                onClick={() => navigate("/dashboard/customer")}>Cancel</button>
            </form>
        </div>
    )
}
export default CustomerInsert
