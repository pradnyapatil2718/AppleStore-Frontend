import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useForm } from "react-hook-form"
import axios from "axios"
import API_BASE_URL from "../Config"

function CategoryUpdate() {
    const { id } = useParams()
     const API_URL = API_BASE_URL + "/api/category/"
    const [error, setError] = useState("")
    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors }
    } = useForm()

    const navigate = useNavigate()

    useEffect(() => {
        axios.get(`${API_URL}${id}`)
            .then(response => {
                setValue("CategoryName", response.data.CategoryName)
            })
            .catch(err => {
                console.log(err)
                setError("Data Fetch Failed")
            })
    }, [id, setValue])

    const updateCategory = async (data) => {
        try {
            await axios.put(`${API_URL}${id}/`, {
                CategoryName: data.CategoryName
            })

            alert("Category Updated Successfully")
            navigate("/dashboard/category")
        } catch (err) {
            console.log(err)
            setError("Update Failed")
        }
    }

    return (
        <div className="container mt-5">
            <h2>Update Category</h2>

            {error && <p className="text-danger">{error}</p>}

            <form onSubmit={handleSubmit(updateCategory)}>
                <div className="mb-3">
                    <label className="form-label">Category Name</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Enter Category Name"
                        {...register("CategoryName", {
                            required: "Category name is required"
                        })}
                    />
                    {errors.CategoryName && (
                        <p className="text-danger">
                            {errors.CategoryName.message}
                        </p>
                    )}
                </div>

                <button type="submit" className="btn btn-success">Update</button>
                <button
                    type="button"
                    className="btn btn-secondary ms-2"
                    onClick={() => navigate("/dashboard/category")}
                >
                    Cancel
                </button>
            </form>
        </div>
    )
}

export default CategoryUpdate