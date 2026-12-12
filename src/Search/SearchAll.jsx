
import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import Navbar from "../components/Navbar"

function SearchAll(){

    const Product_API_URL = `${import.meta.env.VITE_API_URL}/api/product/`

    const [product,setProduct] = useState([])
    const [error,setError] = useState("")

   
const showProduct = async () => {
    try {
        console.log("API URL:", Product_API_URL)

        const res = await axios.get(Product_API_URL)

        console.log("Product Response:", res.data)

        setProduct(res.data)
        setError("")
    }
    catch (err) {
        console.log("Error:", err.message)
        console.log("Status:", err.response?.status)
        console.log("Response:", err.response?.data)

        setError("Failed to load Products")
    }
}


    useEffect(()=>{
        showProduct()
    },[])

    return(
       <>
     
        <div className="container mt-4">
         <Navbar/>

            {error && <p className="text-danger">{error}</p>}

            <div className="row">

                {
                    product.map(p=>(
                    
                        <div className="col-md-4 col-sm-6 mb-4" key={p.ProductId}>
                             
                           <div className={`card h-100 ${Number(p.Quantity) === 0 ? "opacity-50 pe-none" : ""}`}>

                                  {p.Quantity === 0 && (
                                <div className="position-absolute top-0 start-0 bg-danger text-white px-2 py-1">
                                    Out of Stock
                                </div>
                            )}
                                <img
                                    className="card-img-top"
                                  src={`${import.meta.env.VITE_API_URL}/media/products/${p.ProductImage}`}
                                    alt={p.ProductName}
                                    style={{height:"220px", objectFit:"contain"}}
                                />

                                <div className="card-body">

                                    <h5 className="card-title">
                                        {p.ProductName}
                                    </h5>

                                    <p className="card-text">
                                        Price: ₹{p.Price}
                                    </p>

                                <Link to={`/details/${p.ProductId}`} className="btn btn-primary">
                                    Details
                                </Link>

                                </div>

                            </div>

                        </div>
                    ))
                }

            </div>

        </div>
         </>
    )
}

export default SearchAll
