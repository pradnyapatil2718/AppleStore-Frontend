
import API_BASE_URL from "../config";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";

function ProductUpdate() {
    const { id } = useParams();

    const API_URL = API_BASE_URL + "/api/product/";
    const CATEGORY_URL = API_BASE_URL + "/api/category/";

    const [error, setError] = useState("");
    const [category, setCategory] = useState([]);
    const [oldImage, setOldImage] = useState("");

    const { register, handleSubmit, setValue, formState: { errors } } = useForm();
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

    const showProduct = async () => {
        try {
            const res = await axios.get(`${API_URL}${id}/1`);

            setValue("ProductName", res.data.ProductName);
            setValue("CategoryId", res.data.CategoryId);
            setValue("Price", res.data.Price);
            setValue("Quantity", res.data.Quantity);
            setValue("Color", res.data.Color);
            setValue("Storage", res.data.Storage);
            setValue("Description", res.data.Description);

            setOldImage(res.data.ProductImage);
        }
        catch (err) {
            console.log(err);
            setError("Failed to load Product");
        }
    };

    useEffect(() => {
        showCategory();
        showProduct();
    }, [id]);

    const updateProduct = async (data) => {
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

            await axios.put(`${API_URL}${id}/1/`, formData);

            alert("Product updated successfully");
            navigate("/dashboard/product");
        }
        catch (err) {
            console.log(err.response?.data || err);
            setError(JSON.stringify(err.response?.data || "Update failed"));
        }
    };

    return (
        <div className="container mt-5">
            <h2>Update Product</h2>

            {error && <p className="text-danger">{error}</p>}

            <form onSubmit={handleSubmit(updateProduct)}>
                <label>Product Name</label>
                <input
                    type="text"
                    className="form-control"
                    {...register("ProductName", { required: "Product name is required" })}
                />
                {errors.ProductName && <p className="text-danger">{errors.ProductName.message}</p>}

                <label>Category</label>
                <select
                    className="form-control"
                    {...register("CategoryId", { required: "Please select category" })}
                >
                    <option value="">Select Category</option>
                    {category.map((item) => (
                        <option key={item.CategoryId} value={item.CategoryId}>
                            {item.CategoryName}
                        </option>
                    ))}
                </select>
                {errors.CategoryId && <p className="text-danger">{errors.CategoryId.message}</p>}

                <label>Price</label>
                <input
                    type="number"
                    className="form-control"
                    {...register("Price", { required: "Price is required" })}
                />
                {errors.Price && <p className="text-danger">{errors.Price.message}</p>}

                <label>Quantity</label>
                <input
                    type="number"
                    className="form-control"
                    {...register("Quantity", { required: "Quantity is required" })}
                />
                {errors.Quantity && <p className="text-danger">{errors.Quantity.message}</p>}

                <label>Color</label>
                <input
                    type="text"
                    className="form-control"
                    {...register("Color", { required: "Color is required" })}
                />
                {errors.Color && <p className="text-danger">{errors.Color.message}</p>}

                <label>Storage</label>
                <input
                    type="text"
                    className="form-control"
                    {...register("Storage", { required: "Storage is required" })}
                />
                {errors.Storage && <p className="text-danger">{errors.Storage.message}</p>}

                <label>Description</label>
                <textarea
                    className="form-control"
                    {...register("Description", { required: "Description is required" })}
                />
                {errors.Description && <p className="text-danger">{errors.Description.message}</p>}

                <label>Current Image: {oldImage?.split("/").pop()}</label>

                <input
                    type="file"
                    className="form-control"
                    accept="image/*"
                    {...register("ProductImage")}
                />

                <button type="submit" className="btn btn-success mt-3">
                    Update
                </button>

                <button
                    type="button"
                    className="btn btn-secondary ms-2 mt-3"
                    onClick={() => navigate("/dashboard/product")}
                >
                    Cancel
                </button>
            </form>
        </div>
    );
}

export default ProductUpdate;
