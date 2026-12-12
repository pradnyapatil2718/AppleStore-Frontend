
import { NavLink, useNavigate } from "react-router-dom"

function Menu() {
    const navigate = useNavigate()

    function logout() {
        localStorage.removeItem("isAdmin")
        localStorage.removeItem("custId")
        localStorage.removeItem("custName")
        localStorage.removeItem("access")
        localStorage.removeItem("refresh")

        navigate("/searchAll")
    
    }

    return (
        <aside className="admin-sidebar">
            <div className="admin-brand">
                <img src="/apple.svg" alt="Apple Logo" width="40" height="40"/>
                <span className="fw-semibold">Apple Store</span>
            </div>

            <p className="sidebar-heading">MAIN MENU</p>

            <NavLink
                to="/dashboard"
                end
                className={({ isActive }) =>
                    `sidebar-link ${isActive ? "active" : ""}`
                }
            >
                <i className="bi bi-grid"></i>
                Dashboard
            </NavLink>

            <NavLink to="/dashboard/product" className="sidebar-link">
                <i className="bi bi-box-seam"></i>
                Products
            </NavLink>

            <NavLink to="/dashboard/category" className="sidebar-link">
                <i className="bi bi-tags"></i>
                Categories
            </NavLink>

            <NavLink to="/dashboard/order" className="sidebar-link">
                <i className="bi bi-cart3"></i>
                Orders
            </NavLink>

            <NavLink to="/dashboard/customer" className="sidebar-link">
                <i className="bi bi-people"></i>
                Customers
            </NavLink>

            <NavLink to="/dashboard/payment" className="sidebar-link">
                <i className="bi bi-credit-card"></i>
                Payments
            </NavLink>

            <NavLink to="/dashboard/cart" className="sidebar-link">
                <i className="bi bi-bag"></i>
                Cart
            </NavLink>

            <div className="sidebar-bottom">
                <button
                    className="sidebar-link logout-link"
                    onClick={logout}
                >
                    <i className="bi bi-box-arrow-right"></i>
                    Logout
                </button>
            </div>
        </aside>
    )
}

export default Menu
