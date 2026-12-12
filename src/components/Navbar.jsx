import { Link, useNavigate } from "react-router-dom"
import { useContext, useState } from "react"
import { AuthContext } from "./AuthContext"
import { CartContext } from "./CartContext"
import { FaShoppingCart } from "react-icons/fa"
import { Dropdown, Badge } from "react-bootstrap"

function Navbar() {
    const { logout, custName, isLogin } = useContext(AuthContext)
    const { cartCount, cart, products } = useContext(CartContext)

    const [search, setSearch] = useState("")
    const navigate = useNavigate()

    const filteredProducts = products.filter(item =>
        item.ProductName?.toLowerCase().includes(search.toLowerCase())
    )

    const handleSearch = (product) => {
        setSearch("")
        navigate(`/details/${product.ProductId}`)
    }
     function handleLogout() {
        logout()
        navigate("/searchAll")
    }

    return (
        <nav className="navbar navbar-expand-lg bg-white border-bottom">
            <div className="container">
                <Link to="/" className="navbar-brand d-flex align-items-center gap-2">
                    <img src="/apple.svg" alt="Apple Logo" width="30" height="30" />
                    <span className="fw-semibold">Apple Store</span>
                </Link>

                {isLogin && (
                    <span className="navbar-text text-muted me-3">
                        Welcome, {custName}
                    </span>
                )}

                <div className="navbar-nav ms-auto align-items-center">
                    <div className="position-relative me-3" style={{ width: 350 }}>
                        <input
                            className="form-control"
                            type="search"
                            placeholder="Search a product..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />

                        {search.trim() !== "" && (
                            <div
                                className="position-absolute bg-white border rounded shadow w-100 mt-1"
                                style={{ zIndex: 1050, maxHeight: 300, overflowY: "auto" }}
                            >
                                {filteredProducts.length > 0 ? (
                                    filteredProducts.map(item => (
                                        <button
                                            key={item.ProductId}
                                            type="button"
                                            className="dropdown-item p-2"
                                            onClick={() => handleSearch(item)}
                                        >
                                            {item.ProductName}
                                        </button>
                                    ))
                                ) : (
                                    <div className="p-3 text-muted">
                                        No products found
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    <Link to="/searchAll" className="nav-link text-dark">Search All</Link>

                    <Dropdown align="end">
                        <Dropdown.Toggle variant="light" id="dropdown-basic">
                            <FaShoppingCart color="black" fontSize="23px" />
                            <Badge bg="dark">{cartCount}</Badge>
                        </Dropdown.Toggle>

                        <Dropdown.Menu style={{ minWidth: 370 }}>
                            {cart.length === 0 ? (
                                <div className="text-center p-3">Cart is Empty!</div>
                            ) : (
                                <>
                                    {cart.map(item => {
                                        const product = products.find(
                                            p => Number(p.ProductId) === Number(item.ProductId)
                                        )

                                        return (
                                            <div key={item.CartId} className="d-flex justify-content-between px-3 py-2">
                                                <span>{product?.ProductName || "Loading product..."}</span>
                                                <Badge bg="secondary">Qty: {item.Quantity}</Badge>
                                            </div>
                                        )
                                    })}
                                    <Dropdown.Divider />
                                    <div className="text-center p-2">
                                        <Link to="/cartitem" className="btn btn-dark btn-sm">
                                            View Cart
                                        </Link>
                                    </div>
                                </>
                            )}
                        </Dropdown.Menu>
                    </Dropdown>

                    {isLogin && (
                        <button className="btn btn-link text-dark" onClick={handleLogout}>
                            Logout
                        </button>
                    )}
                </div>
            </div>
        </nav>
    )
}

export default Navbar