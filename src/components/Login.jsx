
import { useContext, useState } from "react"
import { AuthContext } from "./AuthContext"
import { useForm } from "react-hook-form"
import axios from "axios"
import { Link, useNavigate } from "react-router-dom"
import Navbar from "./Navbar"
import API_BASE_URL from "../Config"

function Login() {
    const API_URL = API_BASE_URL + "/api/customer-login/"

    const [error, setError] = useState("")
    const { register, handleSubmit, formState: { errors } } = useForm()
    const navigate = useNavigate()

    const { login } = useContext(AuthContext)

    const getdata = async (data) => {
        setError("")

        try {
            const response = await axios.post(API_URL, {
                Email: data.Email,
                Password: data.Password
            })

            console.log("Login Response:", response.data)

            if (response.data.message === "Login successful") {
                login(
                    response.data.customer_id,
                    response.data.customer_name
                )

                localStorage.setItem("access", response.data.access)
                localStorage.setItem("refresh", response.data.refresh)
                localStorage.setItem("customer_id", response.data.customer_id)
                localStorage.setItem("customer_name", response.data.customer_name)

                alert("Customer Login Successful")
                navigate("/searchAll")
            }
            else {
                setError(response.data.message || "Login failed")
            }
        }
        catch (error) {
            console.log("Status:", error.response?.status)
            console.log("Django Error:", error.response?.data)

            setError(error.response?.data?.message || "Invalid email or password")
        }
    }

    return (
        <div style={{ minHeight: "100vh", backgroundColor: "#ffffff" }}>
            <Navbar />

            <div className="container">
                <div
                    className="row justify-content-center align-items-center"
                    style={{ minHeight: "80vh" }}
                >
                    <div className="col-12 col-md-7 col-lg-5">
                        <div className="text-center mb-4">
                            <h1 className="fw-bold mb-3" style={{ fontSize: "38px" }}>
                                Sign in to Apple Store
                            </h1>

                            <p className="text-secondary fs-5">
                                Sign in with your account to continue.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit(getdata)}>
                            <div className="mb-3">
                                <input
                                    type="text"
                                    placeholder="Email "
                                    className="form-control form-control-lg"
                                    style={{
                                        height: "60px",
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
                                    type="password"
                                    placeholder="Password"
                                    className="form-control form-control-lg"
                                    style={{
                                        height: "60px",
                                        borderRadius: "12px",
                                        fontSize: "17px"
                                    }}
                                    {...register("Password", {
                                        required: "Enter your password"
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
                                Continue
                            </button>
                        </form>

                        <div className="text-center mt-3">
                            <p className="text-secondary">
                                Don't have an account?{" "}
                                <Link to="/signup" className="text-decoration-none">
                                    Sign Up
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

export default Login
