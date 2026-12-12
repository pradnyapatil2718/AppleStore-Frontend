
import { useContext } from "react"
import { AuthContext } from "./AuthContext"
import { useNavigate, Link } from "react-router-dom"
import { useForm } from "react-hook-form"

function Admin() {

    let { adminLogin } = useContext(AuthContext)
    let navigate = useNavigate()

    let { register, handleSubmit, formState: { errors } } = useForm()

    let check = (data) => {
        if (data.username === "admin" && data.password === "soft") {
            adminLogin()
            navigate("/dashboard")
        }
        else {
            alert("Invalid username or password")
        }
    }

    return (
        <div
            style={{
                minHeight: "100vh",
                backgroundImage: "url('/background.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat"
            }}
        >

            <nav className="navbar navbar-expand-lg bg-white border-bottom">
                <div className="container">

                    <Link to="/" className="navbar-brand d-flex align-items-center gap-2">
                    <img
                         src="/apple.svg"
                        alt="Apple Logo"
                        width="30"
                        height="30"
                        style={{ objectFit: "contain" }}
                    />
                        <span className="fw-semibold">Apple Store</span>
                    </Link>

                    <div className="navbar-nav ms-auto">
                        <Link to="/" className="nav-link text-dark">
                            Store
                        </Link>
                    </div>

                </div>
            </nav>

            <div
                className="d-flex justify-content-center align-items-center"
                style={{
                    minHeight: "calc(100vh - 65px)",
                    padding: "20px"
                }}
            >

                <div
                    className="card border-0 shadow-lg"
                    style={{
                        width: "100%",
                        maxWidth: "380px",
                        borderRadius: "18px",
                        backgroundColor: "rgba(255,255,255,0.96)"
                    }}
                >

                    <div className="card-body p-4 p-md-5">

                        <div className="text-center mb-4">

                            <img
                                src="/apple.svg"
                                width="45"
                                height="45"
                                alt="Apple Logo"
                                className="mb-3"
                            />

                            <h3 className="fw-bold mb-2">
                                Admin Login
                            </h3>

                            <p className="text-secondary small">
                                Welcome back! Sign in to continue.
                            </p>

                        </div>

                        <form onSubmit={handleSubmit(check)}>

                            <div className="mb-3">

                                <input
                                    type="text"
                                    placeholder="Enter username"
                                    {...register("username", {
                                        required: "Enter Username"
                                    })}
                                    className="form-control form-control-lg"
                                />

                                {errors.username && (
                                    <small className="text-danger">
                                        {errors.username.message}
                                    </small>
                                )}

                            </div>

                            <div className="mb-4">

                                <input
                                    type="password"
                                    placeholder="Enter password"
                                    {...register("password", {
                                        required: "Enter Password"
                                    })}
                                    className="form-control form-control-lg"
                                />

                                {errors.password && (
                                    <small className="text-danger">
                                        {errors.password.message}
                                    </small>
                                )}

                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary btn-lg w-100 rounded-3"
                            >
                                Sign In
                            </button>

                        </form>

                        <div className="text-center mt-4">
                            <small className="text-secondary">
                                Apple Store Admin Panel
                            </small>
                        </div>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default Admin
