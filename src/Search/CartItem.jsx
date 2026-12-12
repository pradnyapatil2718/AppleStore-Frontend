
import { useContext } from "react"
import { useNavigate } from "react-router-dom"
import { FaTrash } from "react-icons/fa"
import { AuthContext } from "../components/AuthContext"
import { CartContext } from "../components/CartContext"
import Navbar from "../components/Navbar"
import API_BASE_URL from "../Config"

function CartItem() {
    const { custId, isLogin } = useContext(AuthContext)

    const {
        cart,
        products,
        loading,
        error,
        cartCount,
        subtotal,
        gst,
        grandTotal,
        increaseQuantity,
        decreaseQuantity,
        removeCartItem,
        saveCart
    } = useContext(CartContext)

    const navigate = useNavigate()

    const checkout = async () => {
        if (!isLogin || !custId) {
            navigate("/login")
            return
        }

        if (cart.length === 0) return

        try {
            await saveCart()
            navigate(`/payment/${custId}/${grandTotal}`)
        } catch (err) {
            console.log(err.response?.data || err.message)
        }
    }

    return (
        <div className="bg-light min-vh-100">
            <Navbar />

            <div className="container py-5">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h2 className="fw-bold mb-1">Shopping Cart</h2>
                        <p className="text-muted mb-0">Review your selected products</p>
                    </div>

                    <span className="badge bg-dark fs-6 px-3 py-2">
                        {cartCount} Items
                    </span>
                </div>

                {error && (
                    <div className="alert alert-danger">{error}</div>
                )}

                {loading ? (
                    <div className="text-center py-5">Loading cart...</div>
                ) : (
                    <div className="row g-4">
                        <div className="col-lg-8">
                            <div className="card border-0 shadow-sm rounded-4">
                                <div className="card-body p-0">
                                    <div className="table-responsive">
                                        <table className="table align-middle mb-0">
                                            <thead className="table-light">
                                                <tr>
                                                    <th className="py-3 ps-4">#</th>
                                                    <th>Product</th>
                                                    <th>Price</th>
                                                    <th>Quantity</th>
                                                    <th className="text-end pe-4">Amount</th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {cart.map((m, index) => {
                                                    const item = products.find(
                                                        p => Number(p.ProductId) === Number(m.ProductId)
                                                    )

                                                    if (!item) return null

                                                    return (
                                                        <tr key={m.CartId}>
                                                            <td className="ps-4 text-muted">
                                                                {index + 1}
                                                            </td>

                                                            <td>
                                                                <div className="d-flex align-items-center gap-3">
                                                                    <img
                                                                        src={`${API_BASE_URL}/media/products/${item.ProductImage}`}
                                                                        alt={item.ProductName}
                                                                        width="75"
                                                                        height="75"
                                                                        style={{ objectFit: "contain" }}
                                                                    />

                                                                    <span className="fw-semibold">
                                                                        {item.ProductName}
                                                                    </span>
                                                                </div>
                                                            </td>

                                                            <td>
                                                                ₹{Number(item.Price).toLocaleString("en-IN")}
                                                            </td>

                                                            <td>
                                                                <div className="d-flex align-items-center gap-2">
                                                                    <button
                                                                        className="btn btn-outline-dark rounded-circle d-flex align-items-center justify-content-center"
                                                                        style={{ width: "32px", height: "32px", padding: 0 }}
                                                                        disabled={Number(m.Quantity) <= 1}
                                                                        onClick={() => decreaseQuantity(m.CartId)}
                                                                    >
                                                                        −
                                                                    </button>

                                                                    <span className="fw-semibold px-1">
                                                                        {m.Quantity}
                                                                    </span>

                                                                    <button
                                                                        className="btn btn-dark rounded-circle d-flex align-items-center justify-content-center"
                                                                        style={{ width: "32px", height: "32px", padding: 0 }}
                                                                        onClick={() => increaseQuantity(m.CartId)}
                                                                    >
                                                                        +
                                                                    </button>

                                                                    <button
                                                                        className="btn btn-outline-danger rounded-circle d-flex align-items-center justify-content-center ms-2"
                                                                        style={{ width: "34px", height: "34px", padding: 0 }}
                                                                        onClick={() => removeCartItem(m.CartId)}
                                                                        title="Remove item"
                                                                    >
                                                                        <FaTrash size={13} />
                                                                    </button>
                                                                </div>
                                                            </td>

                                                            <td className="text-end pe-4 fw-semibold">
                                                                ₹{(
                                                                    Number(item.Price) * Number(m.Quantity)
                                                                ).toLocaleString("en-IN")}
                                                            </td>
                                                        </tr>
                                                    )
                                                })}

                                                {cart.length === 0 && (
                                                    <tr>
                                                        <td colSpan="5" className="text-center py-5">
                                                            <h5 className="text-muted">
                                                                Your cart is empty
                                                            </h5>

                                                            <p className="text-muted mb-0">
                                                                Add some products to get started.
                                                            </p>
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4">
                            <div className="card border-0 shadow-sm rounded-4">
                                <div className="card-body p-4">
                                    <h5 className="fw-bold mb-4">Price Details</h5>

                                    <div className="d-flex justify-content-between mb-3">
                                        <span className="text-muted">Subtotal</span>
                                        <strong>₹{subtotal.toFixed(2)}</strong>
                                    </div>

                                    <div className="d-flex justify-content-between mb-3">
                                        <span className="text-muted">GST (18%)</span>
                                        <strong>₹{gst.toFixed(2)}</strong>
                                    </div>

                                    <hr />

                                    <div className="d-flex justify-content-between align-items-center mb-4">
                                        <h5 className="fw-bold mb-0">Grand Total</h5>

                                        <h4 className="text-success fw-bold mb-0">
                                            ₹{grandTotal.toFixed(2)}
                                        </h4>
                                    </div>

                                    <button
                                        className="btn btn-dark w-100 py-2 rounded-3 fw-semibold"
                                        onClick={checkout}
                                        disabled={cart.length === 0 || loading}
                                    >
                                        Proceed to Checkout
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default CartItem
