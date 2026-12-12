
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import axios from "axios"
import { Link } from "react-router-dom"
import Navbar from "./Navbar"
import API_BASE_URL from "../Config"

function Signup() {
    const API_URL = API_BASE_URL + "/api/customer/"

    const { register, handleSubmit, formState: { errors } } = useForm()
    const [error, setError] = useState("")
    const navigate = useNavigate()

    const insertCustomer = async (data) => {
        setError("")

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
            navigate("/login")
        }
        catch (err) {
            setError("Insert Failed")
            console.log(err.response?.data || err)
        }
    }

    return (
        <div style={{ minHeight: "100vh", backgroundColor: "#ffffff" }}>
            <Navbar />

            <div className="container">
                <div
                    className="row justify-content-center align-items-center"
                    style={{ minHeight: "85vh" }}
                >
                    <div className="col-12 col-md-7 col-lg-5">
                        <div className="text-center mb-4">
                            <h1 className="fw-bold mb-3" style={{ fontSize: "38px" }}>
                                Create Apple Account
                            </h1>

                            <p className="text-secondary fs-5">
                                Enter your details to create an account.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit(insertCustomer)}>
                            <div className="mb-3">
                                <input
                                    type="text"
                                    placeholder="Customer Name"
                                    className="form-control form-control-lg"
                                    style={{
                                        height: "48px",
                                        borderRadius: "12px",
                                        fontSize: "17px"
                                    }}
                                    {...register("CustomerName", {
                                        required: "Enter your name"
                                    })}
                                />

                                {errors.CustomerName && (
                                    <small className="text-danger">
                                        {errors.CustomerName.message}
                                    </small>
                                )}
                            </div>

                            <div className="mb-3">
                                <input
                                    type="email"
                                    placeholder="Email"
                                    className="form-control form-control-lg"
                                    style={{
                                        height: "48px",
                                        borderRadius: "12px",
                                        fontSize: "17px"
                                    }}
                                    {...register("Email", {
                                        required: "Enter your email"
                                    })}
                                />

                                {errors.Email && (
                                    <small className="text-danger">
                                        {errors.Email.message}
                                    </small>
                                )}
                            </div>

                            <div className="mb-3">
                                <input
                                    type="tel"
                                    placeholder="Mobile Number"
                                    className="form-control form-control-lg"
                                    style={{
                                        height: "48px",
                                        borderRadius: "12px",
                                        fontSize: "17px"
                                    }}
                                    {...register("Mobile", {
                                        required: "Enter your mobile number",
                                        pattern: {
                                            value: /^[0-9]{10}$/,
                                            message: "Enter valid 10 digit mobile number"
                                        }
                                    })}
                                />

                                {errors.Mobile && (
                                    <small className="text-danger">
                                        {errors.Mobile.message}
                                    </small>
                                )}
                            </div>

                            <div className="mb-3">
                                <input
                                    type="text"
                                    placeholder="Address"
                                    className="form-control form-control-lg"
                                    style={{
                                        height: "48px",
                                        borderRadius: "12px",
                                        fontSize: "17px"
                                    }}
                                    {...register("Address", {
                                        required: "Enter your address"
                                    })}
                                />

                                {errors.Address && (
                                    <small className="text-danger">
                                        {errors.Address.message}
                                    </small>
                                )}
                            </div>

                            <div className="mb-3">
                                <input
                                    type="text"
                                    placeholder="City"
                                    className="form-control form-control-lg"
                                    style={{
                                        height: "48px",
                                        borderRadius: "12px",
                                        fontSize: "17px"
                                    }}
                                    {...register("City", {
                                        required: "Enter your city"
                                    })}
                                />

                                {errors.City && (
                                    <small className="text-danger">
                                        {errors.City.message}
                                    </small>
                                )}
                            </div>

                            <div className="mb-3">
                                <input
                                    type="password"
                                    placeholder="Password"
                                    className="form-control form-control-lg"
                                    style={{
                                        height: "48px",
                                        borderRadius: "12px",
                                        fontSize: "17px"
                                    }}
                                    {...register("Password", {
                                        required: "Enter your password",
                                        minLength: {
                                            value: 6,
                                            message: "Password must contain at least 6 characters"
                                        }
                                    })}
                                />

                                {errors.Password && (
                                    <small className="text-danger">
                                        {errors.Password.message}
                                    </small>
                                )}
                            </div>

                            {error && (
                                <p className="text-danger text-center">
                                    {error}
                                </p>
                            )}

                            <button
                                type="submit"
                                className="btn btn-primary btn-lg w-100"
                                style={{
                                    height: "55px",
                                    borderRadius: "30px",
                                    fontSize: "17px"
                                }}
                            >
                                Create Account
                            </button>
                        </form>

                        <div className="text-center mt-3">
                            <p className="text-secondary">
                                Already have an account?{" "}
                                <Link to="/login" className="text-decoration-none">
                                    Sign In
                                </Link>
                            </p>
                        </div>

                        <div className="text-center mt-4">
                            <p className="text-secondary">
                                Your account. Your Apple Store.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Signup
