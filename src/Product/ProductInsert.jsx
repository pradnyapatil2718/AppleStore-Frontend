
import API_BASE_URL from "../config";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";

function ProductInsert() {
    const API_URL = API_BASE_URL + "/api/product/";
    const CATEGORY_URL = API_BASE_URL + "/api/category/";

    const [category, setCategory] = useState([]);
    const [error, setError] = useState("");

    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();

    const showCategory = async () => {
        try {
            const res = await axios.get(CATEGORY_URL);
            setCategory(res.data);
        }
        catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        showCategory();
    }, []);

    const insertProduct = async (data) => {
        try {
            const formData = new FormData();

            formData.append("ProductName", data.ProductName);
            formData.append("CategoryId", data.CategoryId);
            formData.append("Price", data.Price);
            formData.append("Quantity", data.Quantity);
            formData.append("Color", data.Color);
            formData.append("Storage", data.Storage);
            formData.append("Description", data.Description);

            if (data.ProductImage && data.ProductImage.length > 0) {
                formData.append("ImageFile", data.ProductImage[0]);
            }

            await axios.post(API_URL, formData);

            alert("Product inserted successfully");
            navigate("/dashboard/product");
        }
        catch (err) {
            console.log(err.response?.data);
            setError("Failed to insert product");
        }
    };

    return (
        <div className="container mt-5">
            <h2>Product Form</h2>

            {error && <p className="text-danger">{error}</p>}

            <form onSubmit={handleSubmit(insertProduct)}>
                <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Enter Product Name"
                    {...register("ProductName", {
                        required: "Product name is required"
                    })}
                />
                {errors.ProductName && <p className="text-danger">{errors.ProductName.message}</p>}

                <select
                    className="form-control mb-2"
                    {...register("CategoryId", {
                        required: "Please select category"
                    })}
                >
                    <option value="">Select Category</option>
                    {category.map((item) => (
                        <option key={item.CategoryId} value={item.CategoryId}>
                            {item.CategoryName}
                        </option>
                    ))}
                </select>
                {errors.CategoryId && <p className="text-danger">{errors.CategoryId.message}</p>}

                <input
                    type="number"
                    className="form-control mb-2"
                    placeholder="Enter Price"
                    {...register("Price", {
                        required: "Price is required"
                    })}
                />
                {errors.Price && <p className="text-danger">{errors.Price.message}</p>}

                <input
                    type="number"
                    className="form-control mb-2"
                    placeholder="Enter Quantity"
                    {...register("Quantity", {
                        required: "Quantity is required"
                    })}
                />
                {errors.Quantity && <p className="text-danger">{errors.Quantity.message}</p>}

                <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Enter Color"
                    {...register("Color", {
                        required: "Color is required"
                    })}
                />
                {errors.Color && <p className="text-danger">{errors.Color.message}</p>}

                <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Enter Storage"
                    {...register("Storage", {
                        required: "Storage is required"
                    })}
                />
                {errors.Storage && <p className="text-danger">{errors.Storage.message}</p>}

                <textarea
                    className="form-control mb-2"
                    placeholder="Enter Description"
                    {...register("Description", {
                        required: "Description is required"
                    })}
                />
                {errors.Description && <p className="text-danger">{errors.Description.message}</p>}

                <input
                    type="file"
                    accept="image/*"
                    className="form-control mb-3"
                    {...register("ProductImage", {
                        required: "Please select an image"
                    })}
                />
                {errors.ProductImage && <p className="text-danger">{errors.ProductImage.message}</p>}

                <button type="submit" className="btn btn-success">
                    Insert
                </button>

                <button
                    type="button"
                    className="btn btn-secondary ms-2"
                    onClick={() => navigate("/dashboard/product")}
                >
                    Cancel
                </button>
            </form>
        </div>
    );
}

export default ProductInsert;
