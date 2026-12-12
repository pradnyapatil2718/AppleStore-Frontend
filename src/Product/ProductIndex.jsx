import API_BASE_URL from "../Config";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function ProductIndex() {
   const API_URL = API_BASE_URL + "/api/product/";
    const [product, setProduct] = useState([]);
    const [error, setError] = useState("");

    const showProduct = async () => {
        try {
            const res = await axios.get(API_URL);
            setProduct(Array.isArray(res.data) ? res.data : []);
            setError("");
        }
        catch (err) {
            setError("Failed to load products");
            console.log(err);
        }
    };

    useEffect(() => {
        showProduct();
    }, []);

    const deleteProduct = async (id) => {
        try {
            let token = localStorage.getItem("access");

            let config = {};

            if (token) {
                config.headers = {
                    Authorization: `Bearer ${token}`
                };
            }

            await axios.delete(`${API_URL}${id}/1/`, config);

            alert("Product Deleted");
            showProduct();
        }
        catch (err) {
            console.log(err);
            setError("Delete Failed");
        }
    };

    return (
        <div>
            <h2>Product List</h2>

            {error && <p className="text-danger">{error}</p>}

            <Link to="/dashboard/product/insert" className="btn btn-primary mb-3">
                Add Product
            </Link>

            <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>Product ID</th>
                        <th>Product Name</th>
                        <th>Category ID</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Storage</th>
                        <th>Description</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {product.map((item) => (
                        <tr key={item.ProductId}>
                            <td>{item.ProductId}</td>
                            <td>{item.ProductName}</td>
                            <td>{item.CategoryId}</td>
                            <td>{item.Price}</td>
                            <td>{item.Quantity}</td>
                            <td>{item.Storage}</td>
                            <td>{item.Description}</td>
                            <td>
                                <Link
                                    to={`/dashboard/product/update/${item.ProductId}/1`}
                                    className="btn btn-warning btn-sm me-2"
                                >
                                    Edit
                                </Link>

                                <button
                                    onClick={() => deleteProduct(item.ProductId)}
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
    );
}

export default ProductIndex;
