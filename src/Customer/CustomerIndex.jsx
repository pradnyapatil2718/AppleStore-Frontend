
import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import axios from "axios"
import API_BASE_URL from "../Config"

function CustomerIndex() {
    const API_URL = API_BASE_URL + "/api/customer/"
    const [customer, setCustomer] = useState([])
    const [error, setError] = useState("")

    const showCustomer = async () => {
        try {
            const res = await axios.get(API_URL)
            setCustomer(res.data)
            setError("")
        }
        catch (err) {
            setError("Failed to load customers")
            console.log(err)
        }
    }

    useEffect(() => {
        showCustomer()
    }, [])

    const deleteCustomer = async (id) => {
        try {
            await axios.delete(`${API_URL}${id}/`)
            alert("Customer Deleted Successfully")
            showCustomer()
        }
        catch (err) {
            setError("Delete failed")
            console.log(err)
        }
    }

    return (
        <div>
            <h2>Customer List</h2>

            {error && <p className="text-danger">{error}</p>}

            <Link className="btn btn-primary mb-3" to="/dashboard/customer/insert">
                Add New Customer
            </Link>

            <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>Customer ID</th>
                        <th>Customer Name</th>
                        <th>Email</th>
                        <th>Mobile</th>
                        <th>City</th>
                        <th>Password</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {customer.map((c) => (
                        <tr key={c.CustomerId}>
                            <td>{c.CustomerId}</td>
                            <td>{c.CustomerName}</td>
                            <td>{c.Email}</td>
                            <td>{c.Mobile}</td>
                            <td>{c.City}</td>
                            <td>{c.Password}</td>
                            <td>
                                <Link to={`/dashboard/customer/update/${c.CustomerId}`}>
                                    <button className="btn btn-warning btn-sm me-2">Edit</button>
                                </Link>

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => deleteCustomer(c.CustomerId)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default CustomerIndex
