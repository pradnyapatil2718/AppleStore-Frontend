import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import axios from "axios"
import API_BASE_URL from "../Config"

function CategoryInsert() {

     const API_URL = API_BASE_URL + "/api/category/"

    const [error, setError] = useState("")

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm()

    const navigate = useNavigate()

    const insertCategory = async (data) => {

        try {

            await axios.post(API_URL, {
                CategoryName: data.CategoryName
            })

            alert("Category Insert Successful")

            navigate("/dashboard/category")

        } catch (err) {

            console.log(err)
            setError("Insert Failed")
        }
    }

    return (
        <div className="container mt-5">

            <h2>Category Form</h2>

            {error && <p className="text-danger">{error}</p>}

            <form onSubmit={handleSubmit(insertCategory)}>

                <div className="mb-3">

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

                <button type="submit" className="btn btn-success">
                    Insert
                </button>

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

export default CategoryInsert