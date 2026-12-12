
import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import axios from "axios"
import API_BASE_URL from "../config"

function CategoryIndex() {
    const API_URL = API_BASE_URL + "/api/category/"
    const [category, setCategory] = useState([])
    const [error, setError] = useState("")

    const getCategory = async () => {
        try {
            const response = await axios.get(API_URL)
            setCategory(response.data)
            setError("")
        } catch (err) {
            console.log(err)
            setError("Data Fetch Failed")
        }
    }

    useEffect(() => {
        getCategory()
    }, [])

    const deleteCategory = async (id) => {
        try {
            await axios.delete(`${API_URL}${id}/`)
            alert("Category Deleted Successfully")
            getCategory()
        } catch (err) {
            console.log(err)
            alert("Delete Failed")
        }
    }

    return (
        <div>
            <h2>Category List</h2>

            {error && <p className="text-danger">{error}</p>}

            <Link to="/dashboard/category/insert" className="btn btn-primary mb-3">
                Add Category
            </Link>

            <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>Category ID</th>
                        <th>Category Name</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {category.map((item) => (
                        <tr key={item.CategoryId}>
                            <td>{item.CategoryId}</td>
                            <td>{item.CategoryName}</td>
                            <td>
                                <Link to={`/dashboard/category/update/${item.CategoryId}`}>
                                    <button className="btn btn-warning btn-sm me-2">Edit</button>
                                </Link>

                                <button
                                    onClick={() => deleteCategory(item.CategoryId)}
                                    className="btn btn-danger btn-sm"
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

export default CategoryIndex
